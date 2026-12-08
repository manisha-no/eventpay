export const getDateandTime=()=>{
    const dateTime=   `${new Date().toLocaleDateString()}-${new Date().toLocaleTimeString()}}`
    return dateTime;

}
  