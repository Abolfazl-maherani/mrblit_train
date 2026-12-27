import { findCityBySlug } from "@/constants/cities"
import { CITY_SPLIT_CHAR } from "@/constants/core"
import { splitStringBy } from "./basic"

export const getCitySlugs = (routeSlug:string):[string, string] =>{
    const [origin="", destination=""] = splitStringBy(routeSlug, CITY_SPLIT_CHAR)
    return [origin, destination]
}

export const isValidCityRouteSlug = (routeSlug: string): boolean => {
    const [origin, destination] = getCitySlugs(routeSlug)
    return Boolean(findCityBySlug(origin) && findCityBySlug(destination))
}

export const normalizeQuery = <T extends Record<string, unknown>>(obj: T): Partial<T> => {
    return Object.fromEntries(
        Object.entries(obj).filter(([, value]) => Boolean(value))
    ) as Partial<T>
}