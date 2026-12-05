'use strict';
/*
 * Video list for the "Töitäni" section.
 *
 * To add a video:    copy one block { ... }, paste it where you want it
 *                    in the list and change the texts and file names.
 * To remove a video: delete its whole block { ... } including the comma.
 *
 * Filter buttons, numbers and counts are built from this list automatically.
 *
 * Fields:
 *   brand     brand name
 *   product   product or service
 *   category  one of the keys in CATEGORIES below
 *   hook      opening line of the video, shown on the card ("" = none)
 *   video     video file in assets/video/ ("" = not available yet)
 *   poster    cover image shown before the video is played
 *   alt       short description of the cover image for screen readers
 */
// Filter groups: key and the text shown on the button
const CATEGORIES = {
    fit: 'Hyvinvointi & fitness',
    beauty: 'Beauty & asusteet',
    muut: 'Muut tuotteet & palvelut'
};
// All videos in the order they are shown
const VIDEOS = [
    {
        brand: 'Vella Fit',
        product: 'Tärinälauta',
        category: 'fit',
        hook: 'Vaikutuksen huomaa heti, suositus 15–20 min päivässä',
        video: '',
        poster: 'assets/img/placeholders/tarinalauta.svg',
        alt: 'Tärinälauta'
    },
    {
        brand: 'Vella Fit',
        product: 'Bodyskanner',
        category: 'fit',
        hook: 'Lihasmassan, kehon nestetasapainon',
        video: '',
        poster: 'assets/img/placeholders/bodyskanner.svg',
        alt: 'Bodyskanner-vaaka'
    },
    {
        brand: 'Banaani',
        product: 'Eyewear',
        category: 'beauty',
        hook: '',
        video: '',
        poster: 'assets/img/placeholders/silmalasit.svg',
        alt: 'Silmälasit'
    },
    {
        brand: 'Oslo Skin Lab',
        product: 'Beauty collagen',
        category: 'beauty',
        hook: 'Sitten selvisi, että',
        video: '',
        poster: 'assets/img/placeholders/kollageeni.svg',
        alt: 'Kollageenijuomapakkaus'
    },
    {
        brand: 'Hollyland',
        product: 'LARK M2',
        category: 'muut',
        hook: 'Niin ison eron',
        video: '',
        poster: 'assets/img/placeholders/mikrofoni.svg',
        alt: 'Langaton mikrofoni'
    },
    {
        brand: 'Hyvin',
        product: 'Proteiinijuomat',
        category: 'fit',
        hook: 'Mä haluan saada päivän proteiinit täyteen helposti,',
        video: '',
        poster: 'assets/img/placeholders/proteiinijuoma.svg',
        alt: 'Proteiinijuomapullo'
    },
    {
        brand: 'N-Asetyl',
        product: 'Hyvinvoinnin.fi',
        category: 'fit',
        hook: 'Hei rouva, kato mitä tuli postista!',
        video: '',
        poster: 'assets/img/placeholders/ravintolisa.svg',
        alt: 'Ravintolisäpurkki'
    },
    {
        brand: 'Pesulinna',
        product: 'Nahkapuku pesuun',
        category: 'muut',
        hook: 'Tää haalari haisee jo kesältä,',
        video: '',
        poster: 'assets/img/placeholders/nahkapuku.svg',
        alt: 'Nahkahaalari'
    },
    {
        brand: 'Vellafit',
        product: 'Kehoskanneri',
        category: 'fit',
        hook: 'Jos sullakin on tuollainen vanha vaaka, joka näyttää vaan painon',
        video: '',
        poster: 'assets/img/placeholders/bodyskanner.svg',
        alt: 'Kehoskanneri-vaaka'
    },
    {
        brand: 'Shoei',
        product: 'Kypärä',
        category: 'muut',
        hook: 'Etsitkö premium-kypärää?',
        video: '',
        poster: 'assets/img/placeholders/kypara.svg',
        alt: 'Moottoripyöräkypärä'
    },
    {
        brand: 'Banaani',
        product: 'Eyewear',
        category: 'beauty',
        hook: '',
        video: '',
        poster: 'assets/img/placeholders/silmalasit.svg',
        alt: 'Silmälasit'
    },
    {
        brand: 'Vellafit',
        product: 'Bodyskanner',
        category: 'fit',
        hook: 'Keskivartaloon on kertynyt',
        video: '',
        poster: 'assets/img/placeholders/bodyskanner.svg',
        alt: 'Bodyskanner-vaaka'
    },
    {
        brand: 'Vellafit',
        product: 'Tärinälauta',
        category: 'fit',
        hook: 'Taidan sanoa niille, että hommaa oma!',
        video: '',
        poster: 'assets/img/placeholders/tarinalauta.svg',
        alt: 'Tärinälauta'
    }
];