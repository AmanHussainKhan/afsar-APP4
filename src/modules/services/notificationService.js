import { where } from "sequelize";

const admin = require("../../config/firebase");
const NotificationToken = require("../../models/index");


export async function sendNotificationToUser(userId,title,body,data={}){
    try {
        // get fcm token for this user
        const token = await NotificationToken.findOne({
            where:{userId}
        });
        if(!token) return console.log(`No token found for user ${userId}`)
       
        const message = {
            notification:{title,body},
            data,
        }
    
        } catch (error) {
        
    }
}