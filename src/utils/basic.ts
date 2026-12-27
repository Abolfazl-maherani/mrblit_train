export const splitStringBy = (str:string, splitChar:string) =>{
    return str.split(splitChar)
}
export const formatPriceToToman = (price:number) =>{
    const toman = Math.round(price / 10)
    return toman.toLocaleString('fa-IR')
}
export const formattedTime = (dateTime:string) => {
    if (!dateTime) {
      return ''
    }
  
    const date = new Date(dateTime)
    if (Number.isNaN(date.getTime())) {
      return dateTime
    }
  
    return date.toLocaleTimeString('fa-IR', {
      hour: '2-digit',
      minute: '2-digit',
    })
  }
  