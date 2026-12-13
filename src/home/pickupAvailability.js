// ZIP3 areas are broad demo weights. These tiers describe no fleet inventory.
const busyAreas = new Set((
  '070 071 072 073 074 075 076 077 100 101 102 103 104 110 111 112 113 114 ' +
  '191 282 300 301 302 303 311 381 400 401 402 430 431 432 450 451 452 ' +
  '460 461 462 480 481 482 483 600 601 602 603 604 605 606 607 608 ' +
  '750 751 752 753 760 761 770 772 900 901 902 906 907 908 910 911 917 923 924 925'
).split(' '));
const moderateAreas = new Set((
  '010 011 015 017 018 019 020 021 022 150 151 152 180 181 189 190 194 ' +
  '200 201 207 208 209 210 211 212 220 221 222 232 271 272 273 274 275 276 ' +
  '280 281 296 314 320 322 327 328 330 331 335 336 350 351 352 370 371 372 ' +
  '405 410 440 441 442 443 454 468 495 530 531 532 550 551 553 554 ' +
  '630 631 633 640 641 660 661 662 731 740 741 780 781 782 800 801 802 ' +
  '840 841 850 851 852 853 890 891 920 921 926 927 928 945 946 950 951 952 ' +
  '956 958 970 972 980 981 984'
).split(' '));

export const PICKUP_RADIUS_MILES = 70;

export function simulatedUnits(zip, vehicle) {
  const area = zip.slice(0, 3);
  const [low, high] = busyAreas.has(area) ? [21, 30] : moderateAreas.has(area) ? [14, 23] : [7, 16];
  let hash = 2166136261;
  for (const character of zip + '/' + vehicle) {
    hash = Math.imul(hash ^ character.charCodeAt(0), 16777619);
  }
  return low + (hash >>> 0) % (high - low + 1);
}
