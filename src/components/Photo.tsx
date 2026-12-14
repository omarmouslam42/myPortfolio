/**
 * Sample photos for the drawn screens, served from Unsplash (free to use under
 * the Unsplash license). Swap any id for a client's own photo when there is one.
 */
const U = "https://images.unsplash.com/photo-";

export const photos = {
  // barber
  barberChair: "1585747860715-2ba37e788b70",
  barberCut: "1503951914875-452162b0f3f1",
  barberRazor: "1599351431202-1e0f0137899a",
  barberTools: "1621605815971-fbc98d665033",
  barberDryer: "1605497788044-5a32c7078486",
  barberRoom: "1536520002442-39764a41e987",
  // food
  burger: "1568901346375-23c9450c58cd",
  burger2: "1572802419224-296b0aeee0d9",
  burger3: "1607013251379-e6eecfffe234",
  fries: "1630384060421-cb20d0e0649d",
  shake: "1572490122747-3968b75cc699",
  salad: "1512621776951-a57141f2eefd",
  bowl: "1546069901-ba9599a7e63c",
  // homes
  villa: "1613977257365-aaae5a9817ff",
  villa2: "1613490493576-7fde63acd811",
  apartment: "1594873604892-b599f847e859",
  apartment2: "1628592102751-ba83b0314276",
  loft: "1662379940109-1026a0dcfe95",
  // fashion
  coat: "1539533113208-f6df8cc8b543",
  coat2: "1578632292335-df3abbb0d586",
  fashion: "1571513800374-df1bbe650e56",
  fashion2: "1580478491436-fd6a937acc9e",
  fashion3: "1613915617430-8ab0fd7c6baf",
  // apothecary
  soap: "1600857544200-b2f666a9a2ec",
  soap2: "1584305574647-0cc949a2bb9f",
  oil: "1608571423539-e951b9b3871e",
  oil2: "1671493229066-f36e86b35841",
  candle: "1594813591867-02e797aa4581",
  candle2: "1643122966676-29e8597257f7",
  // salon / spa
  salon: "1560869713-7d0a29430803",
  spa: "1600334089648-b0d9d3028eb2",
  nails: "1604654894610-df63bc536371",
  // shop products
  backpack: "1553062407-98eeb64c6a62",
  backpack2: "1622560480605-d83c853bc5c3",
  sneakers: "1525966222134-fcfa99b8ae77",
  sneakers2: "1600185365483-26d7a4cc7519",
  watch: "1523275335684-37898b6baf30",
  headphones: "1505740420928-5e560c06d30e",
  // people
  man: "1500648767791-00dcc994a43e",
  man2: "1506794778202-cad84cf45f1d",
  man3: "1560250097-0b93528c311a",
  woman: "1580489944761-15a19d654956",
  woman2: "1544005313-94ddf0286df2",
} as const;

export type PhotoName = keyof typeof photos;

export function photoUrl(name: PhotoName, w = 480) {
  return `${U}${photos[name]}?w=${w}&q=70&auto=format&fit=crop`;
}

export function Photo({
  name,
  w = 480,
  className = "",
  position,
}: {
  name: PhotoName;
  w?: number;
  className?: string;
  position?: string;
}) {
  return (
    // eslint-disable-next-line @next/next/no-img-element -- tiny decorative thumbnails inside drawn screens
    <img
      src={photoUrl(name, w)}
      alt=""
      loading="lazy"
      decoding="async"
      draggable={false}
      className={`block h-full w-full object-cover ${className}`}
      style={position ? { objectPosition: position } : undefined}
    />
  );
}
