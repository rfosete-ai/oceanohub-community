//! Server-rendered translations for the first paint, before the browser preference takes over.
use crate::releases::Summary;
use anyhow::Result;
use askama::Template;
use std::collections::HashMap;

include!(concat!(env!("OUT_DIR"), "/catalogs.rs"));

pub(crate) fn dictionary(code: &str) -> Option<&'static str> {
    CATALOGS
        .binary_search_by_key(&code, |&(tag, _)| tag)
        .ok()
        .map(|i| CATALOGS[i].1)
}

fn locale(tag: &str) -> Option<&'static str> {
    if tag.len() > 90 {
        return None;
    }
    let tag = tag.to_ascii_lowercase().replace('_', "-");
    let mut parts = tag.split('-');
    let base = parts.next()?;
    let rest: Vec<_> = parts.collect();
    if rest
        .iter()
        .any(|s| s.is_empty() || s.len() > 8 || !s.bytes().all(|c| c.is_ascii_alphanumeric()))
    {
        return None;
    }
    let code = match base {
        "zh" | "cmn" | "yue" => {
            let traditional = !rest.contains(&"hans")
                && (base == "yue"
                    || rest
                        .iter()
                        .any(|part| matches!(*part, "hant" | "tw" | "hk" | "mo")));
            if traditional { "zh-Hant" } else { "zh-Hans" }
        }
        "pt" => "pt-BR",
        "no" | "nn" => "nb",
        "tl" => "fil",
        "iw" => "he",
        "in" => "id",
        _ => base,
    };
    CATALOGS
        .iter()
        .map(|&(tag, _)| tag)
        .find(|&tag| tag == code)
}

fn language(header: &str) -> &'static str {
    let (mut best, mut score) = ("en", 0f32);
    // HeaderValue::to_str() only accepts visible ASCII. Limit work on untrusted preference lists.
    for item in header.get(..2048).unwrap_or(header).split(',') {
        let mut parts = item.trim().split(';');
        let tag = parts.next().unwrap_or("").trim();
        let q = match parts.next() {
            None => 1.,
            Some(weight) => weight
                .trim()
                .split_once('=')
                .filter(|(name, _)| name.eq_ignore_ascii_case("q"))
                .and_then(|(_, n)| n.parse::<f32>().ok())
                .unwrap_or(0.),
        };
        if q > score
            && q <= 1.
            && let Some(found) = locale(tag)
        {
            (best, score) = (found, q);
            if q == 1. {
                break;
            }
        }
    }
    best
}

#[derive(Template)]
#[template(path = "panel.html")]
struct Panel<'a> {
    code: &'static str,
    direction: &'static str,
    version: &'static str,
    dictionary: &'static str,
    strings: HashMap<String, String>,
    site_port: u16,
    rows: &'a [Summary],
    live: Option<&'a Summary>,
}
impl Panel<'_> {
    fn t(&self, key: &str) -> &str {
        self.strings.get(key).map(String::as_str).unwrap_or("")
    }
}

pub(crate) fn render(rows: &[Summary], header: &str, site_port: u16) -> Result<String> {
    let code = language(header);
    let dictionary = dictionary(code).ok_or_else(|| anyhow::anyhow!("catálogo ausente"))?;
    let panel = Panel {
        code,
        dictionary,
        site_port,
        rows,
        live: rows.iter().find(|r| r.active),
        direction: if matches!(code, "ar" | "fa" | "he" | "ur") {
            "rtl"
        } else {
            "ltr"
        },
        version: env!("CARGO_PKG_VERSION"),
        strings: serde_json::from_str(dictionary)?,
    };
    Ok(panel.render()?)
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn language_priorities_match_the_browser() {
        for (value, code) in [
            ("zh-HK", "zh-Hant"),
            ("zh-Hans-TW", "zh-Hans"),
            ("pt_PT", "pt-BR"),
            ("no", "nb"),
            ("ru;q=0.2,nl;q=0.5,es;q=0.5", "nl"),
            ("fo,tl", "fil"),
            ("in-ID", "id"),
            ("iw-IL", "he"),
            ("en;q=0,xx,de", "de"),
            ("ar;q=0,*,pt;q=2", "en"),
            ("../pt,zh-Hant", "zh-Hant"),
            ("yue", "zh-Hant"),
            ("de;q=NaN,fi", "fi"),
        ] {
            assert_eq!(language(value), code)
        }
        for path in ["../en", "EN", "en.json", "en/", "en%00", "", "admin.key"] {
            assert!(dictionary(path).is_none())
        }
    }

    #[test]
    fn all_catalogs_render_without_a_network_or_javascript() {
        for &(code, _) in CATALOGS {
            let html = render(&[], code, 8080).unwrap();
            assert!(html.contains(&format!("lang=\"{code}\"")));
            assert!(html.contains("oceanohub key"));
            assert!(!html.contains("data-t=\"new\"></span>"));
        }
        assert_eq!(CATALOGS.len(), 41);
    }
}
