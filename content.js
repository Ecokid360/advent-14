// ============ EDIT YOUR STUFF HERE ============
// This is the only file you need to change.

const TITLE_SMALL = "Christmas Special";
const TITLE_BIG = "for a Monkey";
const SUBTITLE = "A little something every day until Christmas, just for you.";
const SIGNATURE = "All my love";  // the handwritten sign-off on every letter

// Opening flight, in order. Put your pictures in photos/ with these names, or change the list.
// Add a handwritten caption like this: { src: "photos/intro1.jpg", caption: "our first date" }
const INTRO_PHOTOS = ["photos/intro1.jpg", "photos/intro2.jpg", "photos/intro3.jpg",
                      "photos/intro4.jpg", "photos/intro5.jpg", "photos/intro6.jpg"];

const MONKEY_SOUND = "audio/monkey.mp3";  // your clip; a made-up "ooh ooh" plays until it exists
const MONKEY_SAYS = ["Ooh ooh! I love you", "Again! Again!", "You are my banana", "Come here, you", "Best girlfriend ever"];

// Little love notes that drift in now and then
const NOTES = ["I love you, Monkey.", "You are my favourite person.", "Thinking of you right now.",
  "You make December brighter.", "Sending you one very big hug.", "Still have a crush on you."];

// One entry per gift, 12 Dec to 25 Dec.
// Optional on any gift:  photo: "photos/us.jpg"   link: "https://..."   linkText: "Play our song"   coupon: "One movie night"   youtube: "VIDEO_ID"   audio: "audio/clip.m4a" (both play when the gift opens)
const DAYS = [
  { title: "Day one",        message: `HAIIIII ANLIA, MY BABY, Welcome to DECEMBER!!!!

With the month of December, comes the joy of love and celebration (trust)

So this is a little something I have been working on for my sweetcake. Its not a lot, but I tried learning new things and wanted to make something for you cus I felt that I dont do enough.

So FOR MY LOVE, THIS IS AN ADVENT CALENDAR (its a 14 day one cus curse CASE Exams, and learning is hard, and am kinda slow)

My precious, my monkey, I love you so much, your my happiness, my love, AND MY EVERYTHING. Especially my monkey.

The first advent is a little short cus yk... Im sending it late.

MY PRECIOUS SWEETCAKE I LOVE YOU SOOO MUCH MWAHHHHHHHHHH

MERRY ADVANCED CHRISTMAS MY PRINCESS` },  // 12 Dec
  { title: "Day two",        message: `HAIIII MY BABYYYYYYYYY


This is to inform you that you are cordially invited to a puzzle date with me!!!!!!!!

password - monkey`, link: "https://tn.gl/1jA5_jW", linkText: "Start our puzzle date" },  // 13 Dec
  { title: "Day three",      message: `HAIIII MY LOVE,

ANOTHER DAY, ANOTHER GIFT FOR MY PRINCESS, THIS ONES A BIT SPICY SO CANT PUT IT HERE (HEHEHEHE)

Tell me your favourite car and the gift is yours

I LOVE YOU SOOOO VERY MUCHHHH` },  // 14 Dec
  { title: "Day four",       message: `HEY BABYYYYYY

AGAIN A NEW DAY NEW ADVENTURE

So for this day, as you know BOTH (yes both) of us are great artisits and we love each other, and christmas is the joy of sharing.... SOOOO

HERES AN INVITE TO DRAW TOGETHER!!!!

Since pracs are going on, you can redeem a "One Time Ticket" to draw together 💌

I LOVE YOU SOOOO MUCHHH MWAHH`, coupon: "One Time Ticket to draw together", link: "https://magma.com/d/DdyJCV4SH7#vRHAAAEQHAAA_F3d3AAAAAAA", linkText: "Draw with me" },  // 15 Dec
  { title: "Seven months of us", message: `HAIIII MY PRINCESSSSS, MY MONKEY

HAPPY 7 MONTHS TO US!!!!!!!!

WE SAY THIS EVERYTHING BUT MY GOD TIME WENT BY FAST, I SWEAR TO GOD I CONFESSED LIKE 2 MONTHS AGO. ITS BEEN HALF A YEAR PLUS NOW AND ONE OF THE BEST TIMES EVER OF MY LIFE.

My love, you gave me profound happiness which I hadn't discovered and so much joy to fill a lifetime. So much love which I never felt previously and everything in such a duration.

Im so damn happy to meet you and be with you, and calling you my girlfriend makes me the happiest Ive ever been, Im so proud of us and I love us so much.

We had our ups and downs but never ever have we stopped loving each other and I hope to keep that consistent, cus I LOVE YOU SO DAMN MUCH.

As for your advent gift, heres the link below

MWAH I LOVE YOU SOOOO MUCHHHH`, youtube: "igIfiqqVHtA", link: "school.html", linkText: "Open your gift" },  // 16 Dec, the anniversary
  { title: "Day six",        message: `HEYYYY MAH PRINCESSSSSSS

I LOVE YOU SOOOO MUCH AND ITS A NEW DAY WITH A NEW ADVENTTTTTTTTTTTTTTTT

OK SO THIS TIME,

AS YOU KNOW I LOVE KNOWING WHAT YOUR UPTO AND WHAT ALL SO....

LETS DO THIS TREND, EVERY HOUR SINCE WE WAKE UP, WE TAKE A PIC OF OURSELVESSSSSSS HEHEHHEHEHEHEHEEHEHE

THIS IS APP IF YOU WANT TOOOOOO MWAHHH

I LOVE YOU SOOOO MUCHHH`, link: "https://play.google.com/store/apps/details?id=com.lena.manicam", linkText: "Get the photo app" },  // 17 Dec
  { title: "Day seven",      message: `HEYYYYYY MY PRECIOUS CUTIE PATOOTIE


ITS ANOTHER DAY WITH ANOTHER ADVENT FOR MY PRINCESS

I LOVE YOU SOOOOOO MUCH MY BABY AND I LOVE PLAYING WITH YOU

SO THIS TIME, LETS PLAY A GAME OF UNOOOOOOOOOO`, link: "https://scuffeduno.online", linkText: "Play UNO with me" },  // 18 Dec
  { title: "Day eight",      message: `HEYYYYY MY CUTIE SUPER BABYYYYYY MWAH MWAH MAXING MONKEY


IT ISSSSSSSSSSSSSSSSS ANOTHERRRRRR DAYYYY AND ANOTHER ADVENTTTTTTTTTTT


For this Advent: You get a MOVIE NIGHT WITH YOURS TRULYYYYYYYYYYYY FOR ANY MOVIE OF YOUR OWN CHOICEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEE HEHHEHEHEE

MWAHHHHH I LOVE WATCHING WITH YOU HEHEH

I LOVE YHOU SOOOO MUCH ANLIA MY PRECIOUS MWAH`, coupon: "One movie night, you choose" },  // 19 Dec
  { title: "Day nine",       message: `HEYYY MY PRINCESSSS, MY BEAUTIFUL MY LOVE

As you know all princesses deserve beautiful things, so here is yours!

MWAHHHH`, link: "https://digibouquet.net/bouquet/25d393c2-a3b7-42f4-999c-f979c7b20991", linkText: "Open your surprise" },  // 20 Dec
  { title: "Day ten",        message: `HEYYYYY PRINCESSSSSSSS, MY LOVE, MY AMAZINGGGG


I LOVE YOU SOOOOOO MUCHHHH

IT IS ANOTHER DAY AND ANOTHER ADVENT

And as you know Christmass is a time of fun, SO U ARE HEREBY INVITED TO PLAY BOARD GAMES WITH MEEEEEEEEEEEEEEEEEEEEEEEEEEE`, link: "https://buddyboardgames.com/", linkText: "Play board games with me" },  // 21 Dec
  { title: "Day eleven",     message: `HEYYYYYY MY MONKEYYYYYYYY

I LOVE YOUUUU SOOOOO MUCHHHHH

IT IS ANOTHER DAY AND ANOTHER ADVENTTTT

We both love mystery and solving (we yes WE), SO LET US SOLVE AN ESCAPE ROOOOMMMM`, link: "https://casefortwo.com/long-distance?utm_source=ldr", linkText: "Solve the escape room with me" },  // 22 Dec
  { title: "Day twelve",     message: `HEYYYY MS. DOOM-CESS (yes ur my princess)

I LOVE YOUUUUUU SOOOOOOOOO MUCHHHHHHHHH

ITS ANOTHER DAY AND ANOTHER ADVENTTTTTTTTT,

Since we both love drawing and silly stuff, LETS PLAY SOME GARTIC PHONE!!!!!!!`, link: "https://garticphone.com/", linkText: "Play Gartic Phone with me" },  // 23 Dec
  { title: "Christmas Eve",  message: `HEYYYY MY PRINCESSSSSS MY LOVE

I LOVE YOU SOOOOO MUCHHHHHHH

Laughter is the best medicine, so Making it more fun, LETS DO A TRY NOT TO LAUGH CHALLENEGE RAHHHHHH

MWAHHHHHHHHHHHHHHHHHHHHHHHHHHHHH` },  // 24 Dec
  { title: "Merry Christmas, my love", message: `MERRY CHRISTMAS MY MONKEY

Have a wonderful Christmas Day ahead with LOTS OF JOY AND FUNNN, I love you so much and you mean so much to me. Though I dont celebrate Christmas, I wish you a merry Christmas and I WANT TO CELEBRATE IT WITH YOU

I LOVE SOOOOO MUCHHHHHHHHHHH MWAH

(idk how christmas cards acc go like)`, photo: "photos/christmas.jpg", audio: "audio/christmas.m4a" },  // 25 Dec, opens at 6 am
];
// ==============================================
