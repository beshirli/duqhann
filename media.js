// duqhann — Instagram kreatifleri (videolar ve kampanya görselleri)
//
// Nasıl eklenir:
//   1) Dosyayı assets/videolar/ (mp4) ya da assets/gorseller/ (jpg/png/webp) klasörüne koyun.
//   2) Aşağıdaki listeye bir satır ekleyin.
//
// Alanlar:
//   type   : "video" ya da "image"
//   src    : dosya yolu
//   poster : (yalnız video, isteğe bağlı) video yüklenene kadar görünen kapak görseli
//   orient : "dikey" (9:16, Reels) · "portre" (4:5 gönderi) · "yatay" (16:9) · "kare" (1:1)
//   title  : sergide etikette ve alt başlıkta görünen ad
//   link   : (isteğe bağlı) Instagram gönderisinin adresi
//   cat    : (isteğe bağlı) yalnızca bu salonda göster: elbise, kimono, kaftan, pareo, yatak, sofra, canta
//
// Sergi koridorunda her MEDIA_EVERY eserde bir kreatif duvara "video yerleştirmesi" olarak asılır;
// videolar sessiz ve döngüde, yalnızca görünürken oynar. Hikâye bölümünde de hepsi listelenir.

const MEDIA_EVERY = 6;

const MEDIA = [
  { type: "video", src: "assets/videolar/sanatin-giyilebilir-hali.mp4", orient: "dikey",
    title: { tr: "Sanatın giyilebilir hali", en: "Art you can wear" },
    link: "https://www.instagram.com/duqhann/reel/Dcq06SFN5DS/" },
  { type: "video", src: "assets/videolar/ahtapot.mp4", orient: "dikey",
    title: { tr: "Paisley ahtapot", en: "The paisley octopus" },
    link: "https://www.instagram.com/duqhann/reel/DcdCufKtlFI/" },
  { type: "image", src: "assets/gorseller/kus.jpg", orient: "portre",
    title: { tr: "Kumaştan bir kuş", en: "A bird of block print" },
    link: "https://www.instagram.com/duqhann/p/Ddogk9xN9xZ/" },
  { type: "video", src: "assets/videolar/kelebekler.mp4", orient: "dikey",
    title: { tr: "Desenden kelebekler", en: "Butterflies from the print" },
    link: "https://www.instagram.com/duqhann/reel/DeRPEYBNaqX/" },
];
