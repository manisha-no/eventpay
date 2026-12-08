
import { getDateandTime } from '../services/system.services';
import {dateTime} from '../services/system.servics.js';

const   getHealth=(req,res)=>{
    const dateTime=getDateandTime();
        req.statusCode(200).json({
        status:"ok",
        message:`server is running`,
        date:dateTime,
      
    })

}
export const getAbout=(req,res)=>{
    router.get("/api/v1/about",(req,res) => {
    res.status(400).json({
        name:"Eventpay",
        description:"this is an event management application .thank you!!!",
    });
})}


