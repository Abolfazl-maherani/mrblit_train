export const CITIES = [
  {
    label: "تهران",
    slug: "tehran",
    value: 1
  },
  {
    label: "اصفهان",
    slug: "isfahan",
    value: 21
  },
  {
    label: "مشهد",
    slug: "mashhad",
    value: 191
  },
  {
    label: "شیراز",
    slug: "shiraz",
    value: 255
  },
  {
    label: "کرج",
    slug: "karaj",
    value: 165
  },
  {
    label: "کرمان",
    slug: "kerman",
    value: 167
  },
  {
    label: "قم",
    slug: "qom",
    value: 161
  },
  {
    label: "همدان",
    slug: "hamedan",
    value: 117
  }
]
export const findCityBySlug = (slug:string)=>{
    return CITIES.find(city => city.slug === slug)
}
export const findCityByValue = (value: number) => {
    return CITIES.find(city => city.value === value)
}
export const getCityIdBySlug = (slug:string)=>{
    const city = findCityBySlug(slug)
    return city?.value
} 