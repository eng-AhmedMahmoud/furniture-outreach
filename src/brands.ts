export type AdStatus = 'no-ads' | 'unknown'

export type Brand = {
  handle: string
  name: string
  city: string
  followers: string
  followersNum: number
  adStatus: AdStatus
  note?: string
}

export const brands: Brand[] = [
  // Tanta — verified no Meta ads
  { handle: 'marrouf_furniture', name: 'Marrouf Furniture', city: 'Tanta', followers: '37.3K', followersNum: 37300, adStatus: 'no-ads', note: 'Since 1992' },
  { handle: 'luxuryhouseeg', name: 'Luxury House', city: 'Tanta', followers: '65K', followersNum: 65000, adStatus: 'no-ads', note: 'El Mutawakil St' },
  { handle: 'elsawy_furniture', name: 'Elsawy Furniture', city: 'Tanta', followers: '25K', followersNum: 25000, adStatus: 'no-ads', note: 'Abdelhalim St' },
  { handle: 'drevvno_wood_works', name: 'Drevvno', city: 'Tanta', followers: '6K', followersNum: 6000, adStatus: 'no-ads', note: 'Kitchens + bedrooms' },
  { handle: 'highlifestores.eg', name: 'High Life', city: 'Tanta', followers: '2.5K', followersNum: 2500, adStatus: 'no-ads' },
  { handle: 'samygallery', name: 'Home Decor by Samy', city: 'Tanta', followers: '2.4K', followersNum: 2400 , adStatus: 'no-ads' },

  // Mahalla
  { handle: 'dawafurniture24', name: 'Daawa Furniture', city: 'El-Mahalla El-Kubra', followers: '2.5K', followersNum: 2500, adStatus: 'no-ads' },

  // Kafr El Sheikh
  { handle: 'badawy.palace', name: 'Badawy Palace', city: 'Kafr El Sheikh', followers: '4K', followersNum: 4000, adStatus: 'no-ads', note: 'Kalifa Mamoun St' },

  // Damietta — verified no Meta ads
  { handle: 'athathdamyat', name: 'Damietta Furniture Expo', city: 'Damietta', followers: '38.3K', followersNum: 38300, adStatus: 'no-ads', note: '100+ factories org' },
  { handle: 'elhagary_furnlture', name: 'El Hagary Furniture', city: 'Damietta', followers: '12.8K', followersNum: 12800 , adStatus: 'no-ads' },
  { handle: 'ali_elgenedy_furniture', name: 'Ali El Genedy', city: 'Damietta', followers: '16.8K', followersNum: 16800, adStatus: 'no-ads' },
  { handle: 'masoudelkholy.furniture', name: 'Masoud El Kholy', city: 'Damietta', followers: '15.3K', followersNum: 15300 , adStatus: 'no-ads' },
  { handle: 'asalfurniture', name: 'ASAL Furniture', city: 'Damietta', followers: '15.8K', followersNum: 15800, adStatus: 'no-ads', note: 'Since 1960' },
  { handle: '3mfurnitureeg', name: '3M Furniture', city: 'Damietta', followers: '17.7K', followersNum: 17700, adStatus: 'no-ads', note: 'Home + hotel + tourist' },
  { handle: 'domiatmobiliamall2', name: 'Domiat Mobilia Mall (Faisal)', city: 'Giza · Damietta brand', followers: '26.6K', followersNum: 26600, adStatus: 'no-ads' },
  { handle: 'dar_damietta_furniture', name: 'Dar Damietta', city: 'Damietta', followers: '5.4K', followersNum: 5400 , adStatus: 'no-ads', note: 'Export-grade' },
  { handle: 'aurafurniture.eg', name: 'Aura Furniture', city: 'New Damietta', followers: '8.1K', followersNum: 8100, adStatus: 'no-ads' },
  { handle: 'arw_zan', name: 'Arw-Zan Furniture', city: 'Damietta', followers: '5.6K', followersNum: 5600 , adStatus: 'no-ads' },
  { handle: 'damietta.furniture.6oct', name: 'Damietta Furniture 6 Oct', city: '6 October · Damietta brand', followers: '3.4K', followersNum: 3400, adStatus: 'no-ads' },
  { handle: 'mwblytlkml', name: 'El Kamel Mobilia', city: 'Damietta', followers: '2.5K', followersNum: 2500, adStatus: 'no-ads' },

  // Damietta — strong candidates (followers verified via search, ad status not confirmed)
  { handle: 'lagaleriefurniture_', name: 'La Galerie Furniture', city: 'Damietta factory', followers: '79.4K', followersNum: 79400, adStatus: 'unknown', note: 'Showroom New Cairo' },
  { handle: 'elvado.furniture', name: 'Elvado Furniture', city: 'Damietta factory', followers: '81.4K', followersNum: 81400, adStatus: 'unknown', note: 'Showroom New Cairo' },
  { handle: 'al_mohandes_furniture', name: 'Al Mohandes Furniture', city: 'Cairo + Damietta', followers: '37.5K', followersNum: 37500, adStatus: 'unknown', note: 'Since 1986' },
  { handle: 'hamada_elkafrawy', name: 'Hamada El Kafrawy', city: 'Damietta', followers: '14.6K', followersNum: 14600, adStatus: 'unknown', note: 'Handcrafted frames' },
  { handle: 'mohamed_elziney_furniture', name: 'Mohamed El Ziney', city: 'Damietta', followers: '5K+', followersNum: 5000, adStatus: 'unknown' },
  { handle: 'mix.house_furniture', name: 'Mix House Furniture', city: 'Damietta — Furniture City', followers: '3K+', followersNum: 3000, adStatus: 'unknown' },
  { handle: 'engiineerelawady', name: 'Eng. El Awady Kitchens', city: 'Damietta', followers: '3K+', followersNum: 3000, adStatus: 'unknown' },
  { handle: 'albarody.furniture', name: 'El Barody Furniture', city: 'Damietta', followers: '3K+', followersNum: 3000, adStatus: 'unknown' },
  { handle: 'arafa._furniture', name: 'Arafa Furniture', city: 'Damietta', followers: '5K+', followersNum: 5000, adStatus: 'unknown' },
  { handle: 'wood.decor.eg', name: 'Wood Decor', city: 'Damietta', followers: '8K+', followersNum: 8000, adStatus: 'unknown' },
  { handle: 'alshehab_style', name: 'Al Shehab Upholstery', city: 'Damietta — Harby St', followers: '3K+', followersNum: 3000, adStatus: 'unknown' },
  { handle: 'elassas_company', name: 'El Assas Kitchens', city: 'New Damietta', followers: '2K+', followersNum: 2000, adStatus: 'unknown', note: 'Dresser + kitchens' },
  { handle: 'mog.azef', name: 'Mog Azef Elegant Furniture', city: 'Damietta', followers: '3K+', followersNum: 3000, adStatus: 'unknown' },
  { handle: 'alhady.co', name: 'Al Hady Realistic 3D', city: 'Damietta', followers: '2K+', followersNum: 2000, adStatus: 'unknown', note: '3D kitchen design' },
  { handle: 'ileerafurniture', name: 'Ileera Furniture', city: 'Damietta', followers: '4K+', followersNum: 4000, adStatus: 'unknown', note: 'Smart furniture' },

  // Mansoura
  { handle: 'forik.smart.furniture', name: 'Forik Smart Furniture', city: 'Mansoura', followers: '8.3K', followersNum: 8300, adStatus: 'unknown', note: 'Has ~5 active ads' },
  { handle: 'elromany.furniture_elmansoura', name: 'El Romany (Mansoura)', city: 'Mansoura', followers: '1.9K', followersNum: 1900, adStatus: 'unknown', note: 'Close to threshold' },

  // Zagazig / Sharqia
  { handle: 'carpiturefurniture', name: 'Carpiture Furniture', city: 'Zagazig + Mansoura + Banha', followers: '5K+', followersNum: 5000, adStatus: 'unknown' },

  // Tanta region — small but interesting
  { handle: 'mohameed_atya', name: 'Mohamed Atya Furniture', city: 'El-Mahalla', followers: '1.4K', followersNum: 1400, adStatus: 'unknown', note: 'Close to threshold' },
  { handle: 'eltayar_furniture_store', name: 'El Tayar Furniture', city: 'Tanta — El Helou St', followers: '2K+', followersNum: 2000, adStatus: 'unknown' },
  { handle: 'kabbanifurniture', name: 'Kabbani Furniture', city: 'Cairo · Tanta branch', followers: '307.8K', followersNum: 307800, adStatus: 'unknown', note: 'National brand — runs ads' },
  { handle: 'royalhousefurniture.eg', name: 'Royal House', city: 'Multi · Tanta branch', followers: '18.3K', followersNum: 18300, adStatus: 'unknown', note: 'Syrian brand' },
  { handle: 'maghawry_furniture_store', name: 'Maghawry Furniture', city: 'Kafr El Sheikh + Tanta', followers: '47.6K', followersNum: 47600, adStatus: 'unknown', note: '5000m mall' },

  // Mansoura misc
  { handle: 'islamfurniture', name: 'Islam Furniture & Gallery', city: 'Mansoura', followers: '1.1K', followersNum: 1100, adStatus: 'unknown', note: 'Below 2K' },
  { handle: 'kshk5250', name: 'Kishk Mobilia', city: 'Mansoura', followers: '1K+', followersNum: 1000, adStatus: 'unknown', note: 'Below 2K' },

  // Additional Damietta brands
  { handle: 'el_bedwehy_furniture', name: 'El Bedwehy', city: 'Damietta', followers: '3K+', followersNum: 3000, adStatus: 'unknown', note: 'Has 1 active ad' },
  { handle: 'elbarashy_furniture', name: 'Qasr El Barashy', city: 'Damietta', followers: '3K+', followersNum: 3000, adStatus: 'unknown' },
  { handle: 'al_ahram_furniture', name: 'Al Ahram Furniture', city: 'Damietta', followers: '5K+', followersNum: 5000, adStatus: 'unknown' },
  { handle: 'alhadidy_furniture', name: 'Alhadidy Furniture', city: 'Damietta', followers: '3K+', followersNum: 3000, adStatus: 'unknown' },
  { handle: 'grandfurniturecairo', name: 'Grand Furniture', city: 'Cairo · Damietta-origin', followers: '10K+', followersNum: 10000, adStatus: 'unknown' },
  { handle: 'readyfurniture2', name: 'Ready Furniture', city: 'Damietta', followers: '3K+', followersNum: 3000, adStatus: 'unknown' },
  { handle: 'mohsen_elbaz_designs', name: 'Mohsen El Baz Designs', city: 'New Damietta', followers: '2K+', followersNum: 2000, adStatus: 'unknown' },
]
