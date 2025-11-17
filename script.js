const zodiacSigns = [
  "Aries",
  "Taurus",
  "Gemini",
  "Cancer",
  "Leo",
  "Virgo",
  "Libra",
  "Scorpio",
  "Sagittarius",
  "Capricorn",
  "Aquarius",
  "Pisces"
];
const compliments = [
  "Tumhari smile sach me pure vibe hai.",
  "Tum bolte kam ho, par impact zyada hota hai.",
  "Tumhari presence hi room ka mood change kar deti hai.",
  "Tum jo sochte ho, woh kaafi deep hota hai.",
  "Tumhara confidence naturally attractive hai.",
  "Tumhari energy bohot positive lagti hai.",
  "Tum sach me dil se clean insaan ho.",
  "Tumhara sense of humor top tier hai.",
  "Tumhari baatein kaafi soothing hoti hain.",
  "Tum logon ko comfortable feel karwate ho.",
  "Tumhara patience admire karne layak hai.",
  "Tumhari vibe kaafi unique hai.",
  "Tum jaise thoughtful log bohot kam hote hain.",
  "Tumhari honesty bohot khoobsurat hai.",
  "Tum genuinely acha feel karwa dete ho.",
  "Tumhara style simple but classy hota hai.",
  "Tum ek silent charisma carry karte ho.",
  "Tumhari positivity logon ko uplift kar deti hai.",
  "Tum naturally charming ho.",
  "Tumhari intuition kaafi strong hai.",
  "Tum kisi bhi situation me calm reh sakte ho — talent hai.",
  "Tumhari eyes bohot expressive hain.",
  "Tumhari dedication inspiring hai.",
  "Tumhari presence se shanti milti hai.",
  "Tum apne logon ke liye always extra effort karte ho.",
  "Tum sach me bohot understanding ho.",
  "Tumhari personality bilkul warm aur soft hai.",
  "Tum bohot maturely handle karte ho cheezein.",
  "Tumhari vibe me ek natural glow hota hai.",
  "Tum ek genuine soul ho — rare cheez."
];
const victimCardCompliments = [
  "Tum itne cute ho ki tumhara drama bhi adorable lagta hai.",
  "Tumhare victim mode me bhi ek alag hi charm hota hai.",
  "Tum jab sad act karte ho, tab bhi lagta hai koi movie scene chal raha ho.",
  "Tumhari emotional acting award-winning hoti hai, sach me.",
  "Tum jab roothte ho na, tab aur zyada sweet lagte ho.",
  "Tumhare nakhre bhi premium quality ke hote hain.",
  "Tumhara 'main bechara' look bilkul heart-melting hota hai.",
  "Tum itne soft ho ki thoda drama perfectly suit karta hai.",
  "Tumhari innocence victim card ko bhi cute bana deti hai.",
  "Tumhare expressions kaafi filmy hote hain — hero level.",
  "Tum itna emotional depth rakhte ho ki drama natural lagta hai.",
  "Tum jab blame game mode me hote ho tab bhi adorable lagte ho.",
  "Tumhara overthinking bhi aesthetic lagta hai.",
  "Tumhara 'sab mere khilaaf' face bilkul meme-worthy hota hai.",
  "Tumhari dramatic pause me bhi poetry chhupi hoti hai.",
  "Tumhara soft heart drama ko bhi cute bana deta hai.",
  "Tum victim card nahi — victim *aesthetic* ho.",
  "Tumhare reactions kaafi premium entertainment provide karte hain.",
  "Tum jab complain karte ho tab bhi sweet lagte ho.",
  "Tum drama nahi karte, tum performance dete ho.",
 
];
const destinyThoughts = [
  "Kismat aaj tumhare favour me planning kar rahi hai.",
  "Future tumse bas ek decision door hai.",
  "Jo rukawat lag rahi hai woh direction ka sign hai.",
  "Destiny tumhe push nahi, guide karti hai.",
  "Kal ki tension se aaj ka focus mat khoo.",
  "Tomorrow tumhare liye kuch naya rakh raha hai.",
  "Jo tumse door ho raha hai, woh zaroori tha.",
  "Future me tumhara glow-up pakka hai.",
  "Destiny tumhe slow nahi kar rahi — prepare kar rahi hai.",
  "Aage ka raasta ab clear hoga.",
  "Jo chaaha tha, woh unexpected form me milega.",
  "Haar bhi kabhi kabhi direction hoti hai.",
  "Universe tumhe test nahi, shape kar raha hai.",
  "Jo likha hai, woh tum tak aa hi jaayega.",
  "Badlav tumhari taraf aa raha hai.",
  "Aage ka time tumhare liye peaceful hoga.",
  "Future me tumhari worth zyada samjhi jayegi.",
  "Destiny tumhe kisi special cheez ke liye ready kar rahi hai.",
  "Aaj ka step kal ka miracle ban sakta hai.",
  "Zindagi ka pattern ab samajh aa raha hai.",
  "Aage koi bada decision aayega.",
  "Kismat me jo tumhara hai, woh koi le nahi sakta.",
  "Future tumse patience maang raha hai.",
  "Universe ka timing perfect hota hai.",
  "Kal ka tum, aaj ke tum se proud hoga.",
  "Jo tum dhoond rahe ho, woh bhi tumhe dhoond raha hai.",
  "Destiny tumhare saath chal rahi hai.",
  "Aage ka time tumhare growth ka hai.",
  "Life ab nayi direction me turn lene wali hai.",
  "Future aaj se hi shape hota hai."
];

const form=document.getElementById('form');
form.addEventListener("submit",(e)=>{
    e.preventDefault();
    const name=document.getElementById('name').value;
    const sirname=document.getElementById('sirname').value;
    const Birthdate=document.getElementById('birthdate').value;
    const BirthMonth=document.getElementById('birthmonth').value;
    const BirthYear=document.getElementById('birthyear').value;
const text=`hi ${name}${sirname} , your zodiac sign is ${zodiacSigns[BirthMonth-1]}, ${compliments[Birthdate-1]}, ${victimCardCompliments[BirthYear%20]},${destinyThoughts[(Birthdate*BirthMonth)%30]}`
document.getElementById('result').textContent=text;
})