//! Bundle only the translation catalogs, never a checkout directory or a runtime data folder.
use std::{env, fs, path::PathBuf};

fn main() {
    println!("cargo:rerun-if-changed=locales");
    let mut codes = Vec::new();
    for entry in fs::read_dir("locales").expect("locales") {
        let entry = entry.expect("locale entry");
        if !entry.file_type().expect("locale file").is_file() {
            continue;
        }
        let path = entry.path();
        if path.extension().is_none_or(|ext| ext != "json") {
            continue;
        }
        let code = path
            .file_stem()
            .and_then(|s| s.to_str())
            .expect("language tag");
        assert!(
            !code.is_empty()
                && code.len() <= 16
                && code.bytes().all(|b| b.is_ascii_alphabetic() || b == b'-')
        );
        codes.push(code.to_owned());
    }
    codes.sort();
    let mut source = String::from("static CATALOGS: &[(&str,&str)] = &[\n");
    for code in &codes {
        source.push_str(&format!("(\"{code}\",include_str!(concat!(env!(\"CARGO_MANIFEST_DIR\"),\"/locales/{code}.json\"))),\n"));
    }
    source.push_str("];\n");
    let out = PathBuf::from(env::var_os("OUT_DIR").expect("Cargo OUT_DIR"));
    fs::write(out.join("catalogs.rs"), source).expect("catalogs.rs");
}
