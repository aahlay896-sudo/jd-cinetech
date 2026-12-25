# JD CineTech Studio — Video Splitter

ဒီ Project က အခမဲ့ Static Website ဖြစ်ပါတယ်။ Website ကို GitHub Pages မှာ တင်နိုင်ပြီး Video ကို Server သို့ Upload မလုပ်ဘဲ အသုံးပြုသူ၏ Browser ထဲမှာ FFmpeg WebAssembly နဲ့ Split လုပ်ပါတယ်။

## လက်ရှိ ပါဝင်သော Feature များ

- MP4 / M4V / MOV ဖိုင်ရွေးခြင်းနှင့် Drag & Drop
- Video Preview၊ Duration၊ File Size၊ Resolution ပြသခြင်း
- 1 မှ 10 ပိုင်းအထိ Auto Split
- Turbo Stream Copy (ပြန် Encode မလုပ်ဘဲ ဖြတ်ခြင်း)
- အပိုင်းတစ်ခုချင်း Preview / Download
- အပိုင်းအားလုံး ZIP Download
- Responsive layout (Computer / Phone)

## သတိပြုရန်

1. ဤ Version သည် Browser ထဲတွင် Video ကို လုပ်ဆောင်သည်။ Server processing မဟုတ်ပါ။ ဒါကြောင့် Website Hosting အတွက် VPS မလိုပါ။
2. Video Engine ကို ပထမဆုံးဖွင့်သည့်အခါ Internet မှ FFmpeg WebAssembly ဖိုင်များကို (~30MB ခန့်) ယူရပါမည်။
3. Stream copy ဖြတ်နည်းသည် Keyframe အနီးတွင် ဖြတ်နိုင်သောကြောင့် အပိုင်းတိုင်း၏ ကြာချိန် အနည်းငယ်ကွာနိုင်သည်။
4. ဖိုင်ကြီးများအတွက် RAM လုံလောက်ရန်လိုသည်။ 1GB ကျော်ဖိုင်များကို Browser / OS / Available RAM ပေါ်မူတည်ပြီး မအောင်မြင်နိုင်ပါ။ 1.5GB ကို အာမခံမထားပါ။
5. ZIP သည် Memory ပိုလိုသောကြောင့် စုစုပေါင်း output 500MB ကျော်ပါက တစ်ပိုင်းချင်း Download လုပ်ရန် အကြံပြုသည်။
6. MP4 output အဖြစ် ထုတ်ပေးသည်။ သာမန် H.264/AAC source များနှင့် အကောင်းဆုံးအလုပ်လုပ်သည်။
7. GitHub Pages Free အတွက် Repository ကို Public လုပ်ထားရန်လိုသည်။ Source code ကို အများမြင်နိုင်သည်။ Password၊ API key သို့မဟုတ် ကိုယ်ရေးကိုယ်တာအချက်အလက် မထည့်ပါနှင့်။

## GitHub Pages ဖြင့် အခမဲ့ Online တင်နည်း (Windows / Chrome)

### အဆင့် 1 — GitHub Account

1. https://github.com ကိုဝင်ပါ။
2. Account မရှိလျှင် Sign up လုပ်ပါ။ ရှိပြီးသားဆို Sign in ဝင်ပါ။

### အဆင့် 2 — Repository အသစ်လုပ်ပါ

1. GitHub ညာဘက်အပေါ်ရှိ `+` ကိုနှိပ်ပြီး `New repository` ကိုရွေးပါ။
2. Repository name ကို `jd-cinetech` လို့ရေးပါ။
3. `Public` ကိုရွေးပါ။
4. `Add a README file` ကို အမှန်ခြစ်ပါ။
5. `Create repository` ကိုနှိပ်ပါ။

### အဆင့် 3 — Project Files တင်ပါ

ZIP ကို Computer ထဲမှာ Extract လုပ်ပါ။ အတွင်းရှိ `package.json`, `vite.config.js`, `index.html`, `src` folder နှင့် `.github` folder တို့ကို Repository ထဲ Upload လုပ်ပါ။

GitHub မှာ `Add file` → `Upload files` ကိုနှိပ်ပြီး Project ထဲရှိဖိုင်များကို တင်နိုင်သည်။ `.github/workflows/deploy.yml` ကို Upload မလုပ်နိုင်ပါက GitHub မှာ `Add file` → `Create new file` ကိုရွေးပြီး filename အကွက်မှာ `.github/workflows/deploy.yml` ဟုရေးကာ ZIP ထဲက deploy.yml စာသားကို ကူးထည့်ပါ။ ထို့နောက် `Commit changes` ကိုနှိပ်ပါ။

### အဆင့် 4 — GitHub Pages ကိုဖွင့်ပါ

1. Repository ထဲက `Settings` ကိုနှိပ်ပါ။
2. ဘယ်ဘက် menu မှ `Pages` ကိုဝင်ပါ။
3. `Build and deployment` အောက်ရှိ `Source` ကို `GitHub Actions` ရွေးပါ။
4. ပြောင်းလဲမှုကို Save လုပ်ပါ (ပေါ်လာပါက)။

### အဆင့် 5 — Website Link ရယူပါ

1. Repository ထဲက `Actions` tab ကိုဝင်ပါ။
2. `Deploy JD CineTech to GitHub Pages` workflow အလုပ်လုပ်တာကို ကြည့်ပါ။
3. အစိမ်းရောင် ✓ ဖြစ်သွားလျှင် `Settings` → `Pages` ကိုပြန်ဝင်ပါ။
4. Website URL ပေါ်လာပါမယ်။ ပုံမှန်အားဖြင့် `https://YOUR-USERNAME.github.io/jd-cinetech/` ပုံစံဖြစ်ပါတယ်။

## Local Preview (အတွေ့အကြုံရှိသူများအတွက်)

Node.js 22 ရှိသော Computer မှာ Project folder ကိုဖွင့်ပြီး Terminal ထဲတွင်:

```bash
npm install
npm run dev
```

Terminal က ပြပေးသော local URL ကို Browser ဖြင့်ဖွင့်ပါ။ Production build စမ်းရန်:

```bash
npm run build
npm run preview
```
