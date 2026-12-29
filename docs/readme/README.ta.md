<a href="https://oceanohub.com/"><img src="../../docs/oceanohub.png" width="342" alt="OceanoHub.com"></a>

# OceanoHub Community · தமிழ்

**[WordPress · 0.7.1 · இணையதளம் · வலைப்பதிவு · கடை](../WORDPRESS.md)** · தனி டொமைன் அல்லது துணை டொமைனைப் பயன்படுத்தவும். கடையில் பணம் பெறுவதை இயக்காமல் WooCommerce நிறுவப்படும். [📷](../GALERIA.md#wordpress)

**[பதிவிறக்கு · Start.html](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.1/oceanohub-start.html)** · [கோப்புகள் · SFTP](../FILES.md) · [Windows x64](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.1/oceanohub-community-0.7.1-windows-x64.zip) · [Linux ARM64](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.1/oceanohub-community-0.7.1-linux-arm64.tar.gz) · [Linux x64](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.1/oceanohub-community-0.7.1-linux-x64.tar.gz) · [SHA256](https://github.com/rfosete-ai/oceanohub-community/releases/download/v0.7.1/SHA256SUMS)

**இலவசமாக முயலுங்கள்** · டொமைன் அல்லது சேவையகம் இன்றி உலாவியில் தற்காலிகச் சோதனை. மாதிரித் தரவைப் பயன்படுத்தி மூடும் அல்லது புதுப்பிக்கும் முன் ஏற்றுமதி செய்யுங்கள்.

**எனது சேவையகத்தைப் பயன்படுத்து** · இணையதளம் / வலைப்பதிவு · 1 GiB · கடை · 2 GiB. SSH வழியாக ஒருமுறை VM ஐத் தயாரிக்கவும். நினைவக அளவு மதிப்பீடு. வளங்களைச் சேர்க்கும் முன் செலவைச் சரிபார்க்கவும்.

### நிலையான தளம் · 0.6.0

> **வெறும் 208 MiB RAM உடன் OceanoHub இயங்கியது**
>
> ஸ்வாப் இல்லாத Debian 12 மெய்நிகர் கணினியில் பதிப்பு 0.6.0 மொத்தம் 360 HTTP கோரிக்கைகளுக்குப் பதிலளித்தது. ஆறு சோதனைச் சுற்றுகளிலும் தலா 1 MiB அளவுள்ள பக்கம் வெளியிடப்பட்டு முந்தைய பதிப்பு மீட்டமைக்கப்பட்டது. [GitHub Actions ↗](https://github.com/rfosete-ai/oceanohub-community/actions/runs/51931282272/job/160560658401)

[நிறுவல் வழிகாட்டி](../cloud/ta.md) · [செயல்விளக்கம்](https://oceanohub.com/apps/oceanohub-community/demo/) · [VM திட்டமிடல்](https://oceanohub.com/apps/oceanohub-community/planejador/) · [🌐 40](../../README.md#readme-languages)

## ஹோஸ்டிங் கட்டுப்பாட்டுப் பலகைகளின் ஒப்பீடு

| பலகை | உரிமம் | சேவையக RAM | முக்கியப் பயன்பாடு |
| --- | --- | --- | --- |
| **[OceanoHub Community](https://oceanohub.com/apps/oceanohub-community/)** | இலவசம் · [MIT](../../LICENSE) | **[208 MiB](https://github.com/rfosete-ai/oceanohub-community/actions/runs/51931282272/job/160560658401)** | ஒரு நிலையான வலைத்தளம் மற்றும் பதிப்பு மீட்டமைப்பு |
| [cPanel Solo Cloud](https://docs.cpanel.net/installation-guide/system-requirements-ubuntu/) | கட்டணம் | 2 GB (Ubuntu) | மின்னஞ்சல் மற்றும் தரவுத்தளங்களுடன் ஒரு கணக்கு |
| [Plesk Web Admin](https://docs.plesk.com/en/release-notes/system-requirements/) | கட்டணம் | 1 GB + 1 GB swap (Linux) | அதிகபட்சம் 10 டொமைன்கள் |
| [aaPanel](https://www.aapanel.com/index-sub-sj.html) | இலவசம் அல்லது Pro | 512 MB | LAMP / LEMP |
| [HestiaCP](https://hestiacp.com/docs/introduction/getting-started) | இலவசம் | 1 GB (SpamAssassin + ClamAV இல்லாமல்) | DNS, மின்னஞ்சல் மற்றும் காப்புப்பிரதிகள் |
| [CloudPanel](https://www.cloudpanel.io/docs/v2/requirements/) | இலவசம் | 2 GB | HTML · PHP · Node.js |
| [Coolify](https://coolify.io/docs/start-with-self-hosted) | சொந்தச் சேவையகத்தில் இலவசம் | 2 GB (பரிந்துரை) | Git மூலம் வெளியிடுதல் மற்றும் கண்டெய்னர் நிர்வாகம் |

சோதனையில் தேர்ச்சி பெற்ற மெய்நிகர் கணினிகளில் மிகக் குறைந்த RAM அளவு 208 MiB. நேரடிப் பயன்பாட்டில் கூடுதல் நினைவகம் தேவைப்படலாம். பிற அளவுகள் வழங்குநர்களின் தேவைகள் அல்லது பரிந்துரைகள். [சோதனை முறையும் ஆதாரங்களும்](../COMPARE.md)

OceanoHub Community என்பது [OceanoHub](https://oceanohub.com/) திட்டத்தின் இலவசத் திறந்த மூல Lite பதிப்பு. முழுப் பதிப்பின் மூலக் குறியீடு தனிப்பட்டதாக இருக்கும். Rust மொழியில் உருவான இந்தப் பதிப்பை மேம்படுத்தி [மாற்றங்களை முன்மொழியலாம்](../../CONTRIBUTING.md).
