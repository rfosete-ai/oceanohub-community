<a href="https://oceanohub.com/"><img src="../../docs/oceanohub.png" width="342" alt="OceanoHub.com"></a>

# OceanoHub Community · हिन्दी

**[WordPress · 0.7.1 · वेबसाइट · ब्लॉग · दुकान](../WORDPRESS.md)** · अलग डोमेन या सबडोमेन लें। दुकान में भुगतान चालू किए बिना WooCommerce इंस्टॉल होता है। [📷](../GALERIA.md#wordpress)

**[डाउनलोड करें · Start.html](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.1/oceanohub-start.html)** · [फ़ाइलें · SFTP](../FILES.md) · [Windows x64](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.1/oceanohub-community-0.7.1-windows-x64.zip) · [Linux ARM64](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.1/oceanohub-community-0.7.1-linux-arm64.tar.gz) · [Linux x64](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.1/oceanohub-community-0.7.1-linux-x64.tar.gz) · [SHA256](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.1/SHA256SUMS)

**मुफ़्त आज़माएँ** · डोमेन या सर्वर के बिना ब्राउज़र में अस्थायी परीक्षण करें। नमूना डेटा लें और बंद या रीफ़्रेश करने से पहले निर्यात करें।

**मेरा सर्वर इस्तेमाल करें** · वेबसाइट / ब्लॉग · 1 GiB · दुकान · 2 GiB. SSH से एक बार VM तैयार करें। मेमोरी का आँकड़ा अनुमानित है। संसाधन बढ़ाने से पहले लागत जाँचें।

### स्थिर साइट · 0.6.0

> **OceanoHub सिर्फ़ 208 MiB RAM में चला**
>
> बिना स्वैप वाली Debian 12 वर्चुअल मशीन पर संस्करण 0.6.0 ने 360 HTTP अनुरोधों का जवाब दिया। छह परीक्षण चक्रों में हर बार 1 MiB का पेज प्रकाशित किया गया और फिर पिछला संस्करण बहाल किया गया। [GitHub Actions ↗](https://github.com/rfosete-ai/oceanohub-community/actions/runs/51931282272/job/160560658401)

[इंस्टॉलेशन गाइड](../cloud/hi.md) · [डेमो](https://oceanohub.com/apps/oceanohub-community/demo/) · [VM योजनाकार](https://oceanohub.com/apps/oceanohub-community/planejador/) · [🌐 40](../../README.md#readme-languages)

## होस्टिंग पैनल की तुलना

| पैनल | लाइसेंस | सर्वर की RAM | मुख्य उपयोग |
| --- | --- | --- | --- |
| **[OceanoHub Community](https://oceanohub.com/apps/oceanohub-community/)** | मुफ़्त · [MIT](../../LICENSE) | **[208 MiB](https://github.com/rfosete-ai/oceanohub-community/actions/runs/51931282272/job/160560658401)** | पिछला संस्करण बहाल करने की सुविधा वाली एक स्थिर साइट |
| [cPanel Solo Cloud](https://docs.cpanel.net/installation-guide/system-requirements-ubuntu/) | सशुल्क | 2 GB (Ubuntu) | ईमेल और डेटाबेस वाला एक खाता |
| [Plesk Web Admin](https://docs.plesk.com/en/release-notes/system-requirements/) | सशुल्क | 1 GB + 1 GB swap (Linux) | अधिकतम 10 डोमेन |
| [aaPanel](https://www.aapanel.com/index-sub-sj.html) | मुफ़्त या Pro | 512 MB | LAMP / LEMP |
| [HestiaCP](https://hestiacp.com/docs/introduction/getting-started) | मुफ़्त | 1 GB (SpamAssassin + ClamAV के बिना) | DNS, ईमेल और बैकअप |
| [CloudPanel](https://www.cloudpanel.io/docs/v2/requirements/) | मुफ़्त | 2 GB | HTML · PHP · Node.js |
| [Coolify](https://coolify.io/docs/start-with-self-hosted) | अपने सर्वर पर मुफ़्त | 2 GB (अनुशंसित) | Git से डिप्लॉयमेंट और कंटेनर प्रबंधन |

परीक्षण में सफल वर्चुअल मशीनों में सबसे कम RAM 208 MiB थी। वास्तविक इस्तेमाल में ज़्यादा RAM लग सकती है। बाकी आँकड़े प्रदाताओं की ज़रूरतों या सिफ़ारिशों पर आधारित हैं। [परीक्षण का तरीका और स्रोत](../COMPARE.md)

OceanoHub Community, [OceanoHub](https://oceanohub.com/) का मुफ़्त और ओपन सोर्स Lite संस्करण है। पूरा संस्करण निजी है। आप Rust में बने इस संस्करण को बेहतर बना सकते हैं और [अपने बदलाव भेज सकते हैं](../../CONTRIBUTING.md)।
