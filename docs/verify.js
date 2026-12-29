(() => {
  const hashes = {
  "1f967427fe2367f156acaca42e44fafead47817d776b3b8399e83faaa7ce13a4": "PhotoFrame-3.0.6.apk",
  "0987414f9ef28e0d6b50683ae1a70253026ce17af9cda4b7395fa63edd5d6980": "BatteryTime-3.0.8.apk",
  "c44a68cef4bdf62e0c924b5a13f04f6d380c1b891d574aaf922eafad708d76b5": "Pulse-3.0.9.apk",
  "aaaa714f7c30825fd420dcb5d819e2d339f8934d6a0b764b986c067d97a74bde": "Breath-3.1.12.apk",
  "233463286702078600ef7e1b0b3e6807d6c3acd42b29d1ea529af02690a38f58": "ClipLog-3.0.6.apk",
  "11c60430f2731c3edfa667d262342662f0cd5b3be174aa273058a6d337f467a9": "DualView-3.0.8.apk",
  "0a80fb4fccb1ae743e2211f6c56de217f0bcd2d25d4e9950a26ba1586a220ce2": "PocketPet-3.0.8.apk",
  "f1f538172a8a1f5f5b2d2a40aab0990e73c84e736635be02564c5aad64722250": "FoldLog-3.0.9.apk",
  "893d87681002135092a8a47ae6f8f2ba664a9595d73323ff866798544797a9c8": "Portal-3.0.7.apk"
};
  const legacyHashes = {
  "463a23ed04b853df76995e149f49ec156aac7c1bda311f917511cc2474406ed4": "Shiguang-3.0.1.apk",
  "5a1b610f1137236acf4467ba2c803f1fb5441ff7f1d2705318ddc9aaea472934": "Xuke-3.0.1.apk",
  "0c00babfe16351a50275bac606501cc8bfef07586a39035200d13d05f1598c84": "Pulse-3.0.1.apk",
  "98f89821dcdf26c74c9d9855b72e2009c2d88d957c6bc6f69cf300fb1ac9f888": "Liujian-3.0.1.apk",
  "1006d0832bcf583e00ba050663a7c85b164c5e16cc2265ea78c93fa3e52663a3": "Duet-3.0.1.apk",
  "46d632df3c380aa3112147d1bfc37bbc3a1cdf9d7d8aaa851e97f051879904a2": "Lulu-3.0.1.apk",
  "cbbf8d176bcb1212d0905334786787e018d7ee5d3f960a4e9bb130562ca14fff": "FoldLog-3.0.1.apk",
  "bd518fc152ad8aee61f759a56274c027cb7024091ff9d52e4312a39ca72a974d": "Portal-3.0.1.apk",
  "f1d82b1aa837c14dcd1a6afbf43d9837390da56377823281746223d8e7727ee8": "Shiguang-2.3.apk",
  "a64a3541554d3f7d9e5f886985ff99c3cb061e9f741bcda58a4b85b5d25735f1": "Xuke-2.6.apk",
  "ef9ecf41d7265e5f66c9dd4260aaf17b3252250eb8441acfe1846455f2e0379f": "Pulse-2.25.apk",
  "9f761d57a3d250e56ddcdfbabc1c154b1260f4b1f1e04862ac955da6697c2be2": "Breath-2.13.apk",
  "47b1e69425da6a05b5d5a97df69b52444d7ebcc68489a511a5740dbaa4ff7960": "Liujian-2.10.apk",
  "b1a9bd90c7f0b14fd8fd4f3c06180d1d0ad39fb9997213cbe4f69ab8ebbbe521": "Duet-2.9.apk",
  "b3d808cd44735253e256e8825574050d145ea839e667f108469a8b40c472dd62": "Lulu-2.3.apk",
  "7a9d96c655ccf8dc4a0e0f6ca2edd8d778924372241ac7e4248e651be2b56c9b": "FoldLog-2.32.apk",
  "15ae4f110545455b494afb300165a828650ade7d4486f6d842c1ca0ae51a9552": "Portal-2.8.apk",
  "ec6fa0914f88c22d5beeb5333891113df54ac2ef19ad1285a7ad58be4e35c27d": "FoldLog-2.19.apk",
  "45cc1d512a0da378a59385dfeec5b71980dba49f170e04c10c1871685ad5141c": "Breath-2.3.apk",
  "2367d10860f947df908d66e5817fd5f8b903bfa94ad2a53908908b37e85855cf": "Lulu-2.2.apk",
  "08238f1e33fd4eda666d23031cafbd104985e0f0de78b2f5a37580d0177a71e7": "Shiguang-2.1.apk",
  "bae23ca1600ed3cf192d96c3b1d95461e6edcde369eb798bbbbcf31fa29ee873": "Xuke-2.2.apk",
  "00679632158aee8d7c966eeaa2aec6c0937530e16f53e45c306d4860c739f0cf": "Pulse-2.7.apk",
  "682beaa725e5f15297249beaf5ece4753f6312aa0e6016a41918ff48697c5c1f": "Liujian-2.6.apk",
  "ff1c06c4511303f1c7659a336b6fa9073a685eac7d41ebeee028f945272364ec": "Duet-2.6.apk",
  "9631030ba7509dae14372942dc2b3cd8c70fee1505dd1ec1a3e879d20c01f569": "FoldLog-2.15.apk",
  "91cca7e8c9eacfaf17b1c5739827a6a4911cbb55674bfe0756d7a503202051e8": "Portal-2.4.apk",
  "a5185b4d25df24f4bae89327f1de6ac10c231a3d25b6a0d376a9a9f7a7e3e787": "Lulu-2.1.apk",
  "95496ff50173f80719957452c75cdfbfb12459278bad84419f6aa6c1f47f59b6": "Pulse-2.6.apk",
  "eada55c8e0a0dc42402e712b18f6c8ee907e96c3a9343a7574ca18d559c547a6": "Breath-2.2.apk",
  "e5206268c0da7d6073a9ba485d5a25b1705ba66a9b1d42f09b895acd1662e30f": "FoldLog-2.13.apk",
  "85c0a9f604f5d63bbb073c6bdd6e70034d4db81a7ca575acdf855b949a797d49": "Portal-2.2.apk",
  "0c3c692cbff2df2378ea8f612a2b9168648e1df12d022f146dbc6a0fae49edfa": "Portal-2.1.apk",
  "a5f44cb056a56e427798327a12b2bd03d8edd6711568cd8d9cd39f7e75be5184": "FoldLog-2.12.apk",
  "a5a979b10f9c3549ad9c5fa7eeae8e7b54c846d2c28872c5fecb32b6a8f61824": "Xuke-2.1.apk",
  "410443cef6c21dc63c39623fe6f8dfcef68f77802a690bac788fc60d2d08a34b": "Pulse-2.5.apk",
  "0792e43a7b0f00ce855b8ffbd15aaeedabd1142380e92807525a419e0e89bc65": "Breath-2.1.apk",
  "b8c00fe74dba606752edf42ea6ca9e5e78b1a6fd32b9b858ccfec4696ddfc0bb": "Liujian-2.5.apk",
  "4d844ce75c5bc7aba216f5e8b3dffe054695b7770429e72639f745fbb5c9c63f": "Duet-2.5.apk",
  "7002420d9228bf8dfc1f9a50354abe4f6437ddf6965d3180b1637216b3062ff6": "Lulu-2.0.apk",
  "65d2c9e3f3b21b3364c7326934026dccad2270c32932d0783894a28b2cfcc104": "FoldLog-2.5.apk",
  "e5252b7b7679cf5a52f7576ccb5e0cd1f279008f73477a8e657f35dde1591339": "Portal-2.0.apk",
  "d9436e04c00e29c4883954d6d01bc9669dd01692af90e2ae41f2646f60dbd70e": "Liujian-2.2.apk",
  "abc25cf9ce4125164d7115855641b7a6bc58997d63424c8484cfd4dfcacaa164": "Lulu-1.9.22.apk",
  "a270639001a961623faff46bb42960582976f71a2b7e0f894dcaf560b2451bb2": "Lulu-1.9.21.apk",
  "2e1e425f801c8347a8ce5cc0fc143d074c8f5245e1f3953c0e869334c4af84d6": "Lulu-1.9.13.apk",
  "a8b0e64bd792dde36f822fc4017e27e055ad0cccf20889c577d45ba2f42ea3d9": "Lulu-1.9.11.apk",
  "63fd91c7c1f68496a08170da30a96470a4dba3ad5ab7e17a744d0fd01f622b19": "FoldLog-2.2.apk",
  "8d57a52a4c17b2c8854d518b4bb3ecc8cbb88ccea4a3c0822afb938410019e4c": "Lulu-1.9.6.apk",
  "bc6017a4b11e3f088a104dac2d01805bbedadc9a67e337886646965b4ba35b20": "Pulse-2.1.apk",
  "3dc8e089883e659f3cec4bbe9d714b44dd743d7a28ff2575e6c7603c3b3cf2a6": "Pulse-2.0.apk",
  "ac5ac0b9bec983db457c5a46e5c50c439fa5c5b187f93342164803388e1c6319": "Duet-2.0.apk",
  "7e613f1cef9f5bfd176f0e040200a44d624c39e7461e3dbc70170599ede50f84": "Liujian-2.0.apk",
  "3992792bea75230456cd0a2c20d1c05cfada7a08a9d9c592526182de09624681": "Breath-1.6.apk",
  "600b5efdb330de7925965a9871a50d290205a4538928131d250e98ba4d28f678": "Shiguang-1.11.apk",
  "73f4bbe8ac29ce8b44dbcabe1d43859e20f05e8c86cf02faad6bba3462373d2c": "Breath-1.5.apk",
  "4278bc4d4030f13c351c90ff2037241413c8c87c3b9fb20ec3d350ad3c1a1a1e": "Duet-1.14.apk",
  "f5233926b3318483047475cf3007fcbe02ef81a3b0de268f18c315801807b2ab": "Shiguang-2.0.apk",
  "080cc5b4ce2fdc419e2ed69064f50b7499dbed1d9275026c3f429c8fc14a9924": "Xuke-2.0.apk",
  "33aa45bc9a8806fdb2d7c39e7836e9a516e245af2ba55a131f26f185d73e77e8": "Pulse-2.4.apk",
  "571eb891b41fc1f367df3ce11c224f102a0ca5d9d7860af27182ddc9d45e5cc0": "Breath-2.0.apk",
  "3592d67b0694121282a3a8651f0dee8e0d620f5194a93dfdf315945aae8fb471": "Liujian-2.1.apk",
  "6d7dbfe8f73999149b6aeda2cc87e326f97326b8402499da4259f79cf034fd9a": "Duet-2.4.apk",
  "0b737800a7fba7b8fab9b4b5338b9cf5b85f15b8178d47c9f8ecaadc576dd057": "Lulu-1.9.12.apk",
  "e93f5c1aa5d0c7c8ad9fab6805fdc56a363205a7334eb34ee47cb7be68de614d": "FoldLog-2.4.apk",
  "0fc18d5a64eb89e1d0f0f7764e1f531109856146daf3a47b4ec4ce08d12af2d1": "Shiguang-2.2.apk",
  "e479b137150272e63f51d1bf2770400df0599b7e078c61db43247aca325a3b62": "Xuke-2.3.apk",
  "9982867bd680c65d065f9af8fae3447a23c18361073b2375145249fd857f1866": "Pulse-2.8.apk",
  "d6f1d4af33fa5727aa0dcb234bea0bde0a6ae8caae5c3d437ccaa343ec0495b3": "Liujian-2.8.apk",
  "07b590d28afbe52c67b7e84a023ae570fac751751f39ec1128cc535732493f8c": "Duet-2.7.apk",
  "b9c9b53789acdc7268657df45d23a93eea6eb2bb8bc19bdd715fc3f92b9fbc0d": "Portal-2.5.apk",
  "17a191a5d3f1933395524d5814c41a9902f7cc20ab724ea5ee2a9407b7c4271f": "PhotoFrame-3.0.4.apk",
  "9286c0953e20d193213291b2689f93d20cb4e19e7eaea940ce436bd56e94d3c2": "BatteryTime-3.0.5.apk",
  "80694bb578cee8e9a94d6ec7b9d2f0ce78a9ed7a36beb704c9cbac360e307d24": "Pulse-3.0.4.apk",
  "4ea3816429e7308c010f82419c851ce4769f7bc2ee1ceb7ffdab4c3320ca2dec": "Breath-3.0.1.apk",
  "fe9e4d90d791a88aba8037dac08a7b6a0d4dc1d09f20c35c652da3e78682dd46": "ClipLog-3.0.4.apk",
  "a46f68658d0705611765c733807097e7be0e8f04bda0c40352e6a98494795f0d": "DualView-3.0.6.apk",
  "6d5a609074d15dc5ff0234fe31349b1bf822c40203c0569bd5d2720d41403aab": "PocketPet-3.0.6.apk",
  "b21056df1aa1e48e20c306f49943f48b8cea2d00d93ff08c7e3115ba2b31c08a": "FoldLog-3.0.5.apk",
  "8aa6c3fecba10a61c332434daf952266122dfd785e76b79fe8fea22a12eace00": "Portal-3.0.4.apk"
};
  const input = document.querySelector('.verifier input');
  const result = document.querySelector('.verify-result');
  if (!input || !result) return;
  const en = document.documentElement.lang === 'en';
  const msg = en ? {
    reading: 'Reading the file on this device…',
    noapi: 'This browser does not provide Web Crypto for file hashing. No file was uploaded. Compare the hash with SHA256SUMS.txt in another tool.',
    error: 'Could not read this file. Please select the downloaded APK again.',
    good: (name) => '✓ File matches the current published ' + name + '. This checks file identity, not whether an app is safe. Nothing was uploaded.',
    other: (name) => 'The bytes match the current official ' + name + ', but the file name is different. Make sure it is the file you intended to check. Checked locally.',
    legacy: (name) => 'The SHA-256 matches the older official ' + name + ', not a current build. We recommend updating. Checked locally; nothing was uploaded.',
    renamedLegacy: ' The file name is different from the original APK name.',
    bad: 'This file does not match any APK supported by this verifier. Check the version and source. Do not bypass Android safety warnings; consider downloading it again from the official release.',
    readinghash: 'File SHA-256: '
  } : {
    reading: '正在本机读取文件…',
    noapi: '当前浏览器不支持用 Web Crypto 计算文件哈希，文件没有被上传。请用其他工具与 SHA256SUMS.txt 比对。',
    error: '无法读取这个文件，请重新选择下载的 APK。',
    good: (name) => '✓ 文件与当前发布的 ' + name + ' 一致。这只能确认文件内容相同，不能证明应用绝对安全。文件没有上传。',
    other: (name) => '文件内容与当前官方 ' + name + ' 一致，但文件名称不同。请确认这是你想检查的文件。校验全程在本机完成。',
    legacy: (name) => 'SHA-256 与官方旧版 ' + name + ' 一致，并非当前版本，建议更新。校验全程在本机完成，文件没有上传。',
    renamedLegacy: ' 文件名称与原始 APK 名称不同。',
    bad: '这个文件与本校验器支持的安装包均不匹配。请核对版本和来源，不要绕过系统安全警告，建议从官方发布页重新下载。',
    readinghash: '文件 SHA-256：'
  };
  let checkId = 0;
  async function check(file) {
    const id = ++checkId;
    result.removeAttribute('aria-busy');
    if (!file) { result.textContent = ''; result.className = 'verify-result'; return; }
    if (!globalThis.crypto || !crypto.subtle) { result.textContent = msg.noapi; result.className = 'verify-result bad'; return; }
    result.textContent = msg.reading; result.className = 'verify-result'; result.setAttribute('aria-busy','true');
    try {
      const digest = await crypto.subtle.digest('SHA-256', await file.arrayBuffer());
      if (id !== checkId) return;
      const hex = Array.from(new Uint8Array(digest), b => b.toString(16).padStart(2, '0')).join('');
      const name = hashes[hex];
      const previous = legacyHashes[hex];
      const displayName = raw => {
        if (!raw) return raw;
        const names = en ? {Shiguang:'PhotoFrame', Xuke:'BatteryTime', Liujian:'ClipLog', Lulu:'PocketPet', Neiwai:'DualView', Duet:'DualView'} : {Shiguang:'拾光相框',PhotoFrame:'拾光相框',Xuke:'实时续航',BatteryTime:'实时续航',Liujian:'全局剪贴板',ClipLog:'全局剪贴板',Lulu:'噜噜桌宠',PocketPet:'噜噜桌宠',Neiwai:'内外屏联动',Duet:'内外屏联动',DualView:'内外屏联动',FoldLog:'折叠屏统计',Pulse:'余量查询',Portal:'任意门',Breath:'屏幕呼吸'};
        return raw.replace(/^([A-Za-z]+)-([0-9.]+)\.apk$/i,(_,n,v)=>(names[n]||n)+' '+v);
      };
      const legacyName = displayName(previous);
      const message = name ? (file.name === name ? msg.good(displayName(name)) : msg.other(displayName(name)))
        : legacyName ? msg.legacy(legacyName) + (file.name === previous ? '' : msg.renamedLegacy) : msg.bad;
      result.textContent = message + '\n' + msg.readinghash + hex;
      result.className = 'verify-result ' + (name ? 'good' : legacyName ? 'legacy' : 'bad');
    } catch (_) {
      if (id !== checkId) return;
      result.textContent = msg.error; result.className = 'verify-result bad';
    }
    finally { if (id === checkId) result.removeAttribute('aria-busy'); }
    if (result.textContent.indexOf('\n') >= 0) {
      const raw = result.textContent; result.textContent = raw.slice(0, raw.indexOf('\n'));
      const code = document.createElement('code'); code.textContent = raw.slice(raw.indexOf('\n') + 1); result.appendChild(code);
    }
  }
  input.addEventListener('change', () => check(input.files[0]));
  const label = input.closest('label');
  if (label) for (const type of ['dragenter','dragover']) label.addEventListener(type, e => { e.preventDefault(); });
  if (label) label.addEventListener('drop', e => { e.preventDefault(); if (e.dataTransfer.files[0]) check(e.dataTransfer.files[0]); });
})();
