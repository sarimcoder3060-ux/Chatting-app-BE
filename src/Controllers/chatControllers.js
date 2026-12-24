import Chat from "../Models/chatModel.js"
import successResponse from "../responseHandlers/successHandler.js";

export const creatOrGetChat = async(req,res) => {
    try {
        const senderId = req.user.id
        const { receiverId } = req.body
        

      console.log(senderId,receiverId);
      

         if (!receiverId) {
      return res.status(400).json({
        success: false,
        message: "Receiver ID is required"
      });
    }

     if (senderId.toString() === receiverId) {
      return res.status(400).json({
        success: false,
        message: "You cannot chat with yourself"
      });
    }

       // Check existing chat
    let chat = await Chat.findOne({
      participants: { $all: [senderId, receiverId] },
      $expr: {
        $eq: [{ $size: "$participants" }, 2]
      }
    });

      if (chat) {
       return successResponse(200,true,"chat already existed",chat,undefined,res)
    }

     // Create new chat
    chat = await Chat.create({
      participants: [senderId, receiverId]
    });

        successResponse(200,true,"chat created successfulyy",chat,undefined,res)
    } catch (error) {
     res.status(500).json({
      success: false,
      message: error.message
    });
    }
}


export const myChats = async(req,res) => {
    try {
        const userId = req.user.id

        const chats = await Chat.find({participants:userId})

        if(!chats){
           return  res.status(400).json({
                success: false,
                message: "Theres no chats"
              });
        }

         successResponse(200,true,"Got chats successfulyy",chats,undefined,res)
    } catch (error) {
        res.status(500).json({
      success: false,
      message: error.message
    });
    }
}


export const getChatWithId = async(req,res) => {
    try {
        const chatId = req.params.chatId
        
        console.log(chatId);
        

        const chat = await Chat.findOne({_id:chatId})



         if(!chat){
            return res.status(400).json({
                success: false,
                message: "Chat not found"
              });
        }
         

        successResponse(200,true,"Got chat successfulyy",chat,undefined,res)
    } catch (error) {
        res.status(500).json({
      success: false,
      message: error.message
    });
    }
}