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
 *   video     video file in assets/video/ ("" = not available yet).
 *             Use .mp4 with H.264 video: HEVC (H.265) and .mov files
 *             do not play in most browsers. The card shows the first frame.
 *   alt       short description of what the video shows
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
        brand: 'Vellafit',
        product: 'Tärinälauta',
        category: 'fit',
        video: 'assets/video/VellaFit.mp4',
        alt: 'Tärinälauta'
    },
    {
        brand: 'Vellafit',
        product: 'Bodyskanner',
        category: 'fit',
        video: '',
        alt: 'Bodyskanner-vaaka'
    },
    {
        brand: 'Banaani',
        product: 'Eyewear',
        category: 'beauty',
        video: 'assets/video/BanaaniHook1.mp4',
        alt: 'Silmälasit'
    },
    {
        brand: 'Oslo Skin Lab',
        product: 'Beauty collagen',
        category: 'beauty',
        video: '',
        alt: 'Kollageenijuomapakkaus'
    },
    {
        brand: 'Hollyland',
        product: 'LARK M2',
        category: 'muut',
        video: 'assets/video/HollylandLark_M2.mp4',
        alt: 'Langaton mikrofoni'
    },
    {
        brand: 'Hyvin',
        product: 'Proteiinijuomat',
        category: 'fit',
        video: '',
        alt: 'Proteiinijuomapullo'
    },
    {
        brand: 'N-Asetyl',
        product: 'Hyvinvoinnin.fi',
        category: 'fit',
        video: '',
        alt: 'Ravintolisäpurkki'
    },
    {
        brand: 'Pesulinna',
        product: 'Nahkapuku pesuun',
        category: 'muut',
        video: '',
        alt: 'Nahkahaalari'
    },
    {
        brand: 'Vellafit',
        product: 'Kehoskanneri',
        category: 'fit',
        video: '',
        alt: 'Kehoskanneri-vaaka'
    },
    {
        brand: 'Shoei',
        product: 'Kypärä',
        category: 'muut',
        video: '',
        alt: 'Moottoripyöräkypärä'
    },
    {
        brand: 'Banaani',
        product: 'Eyewear',
        category: 'beauty',
        video: 'assets/video/BanaaniHook2.mp4',
        alt: 'Silmälasit'
    },
    {
        brand: 'Vellafit',
        product: 'Bodyskanner',
        category: 'fit',
        video: '',
        alt: 'Bodyskanner-vaaka'
    },
    {
        brand: 'Vellafit',
        product: 'Tärinälauta',
        category: 'fit',
        video: 'assets/video/Vellafit_tarinalauta.mp4',
        alt: 'Tärinälauta'
    }
];