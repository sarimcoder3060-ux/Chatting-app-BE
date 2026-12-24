import Message from "../Models/messageModel.js";
import Chat from "../Models/chatModel.js";
import successResponse from "../responseHandlers/successHandler.js";

export const sendMessage = async(req,res) => {
    try {
         const { chatId, text } = req.body;

    const senderId = req.user.id;

    if (!chatId || !text) {
      return res.status(400).json({
        success: false,
        message: "Chat ID and message text are required"
      });
    }

       // Check whether chat exists
    const chat = await Chat.findById(chatId);

    if (!chat) {
      return res.status(404).json({
        success: false,
        message: "Chat not found"
      });
    }


     // Save message
    const newMessage = await Message.create({
      chat: chatId,
      sender: senderId,
      text: text
    });



        successResponse(200,true,"message sent successfully",newMessage,undefined,res)

    } catch (error) {
        return res.status(500).json({
      success: false,
      message: error.message
       });
    }
}


export const getMessageWithId = async(req,res) => {
    try {
        const messageId = req.params.messageId
        
        
        
        
        const message = await Message.findOne({_id:messageId})
        

         if(!message){
            return res.status(400).json({
                success: false,
                message: "Message not found"
              });
        }
         

        successResponse(200,true,"Got chat successfulyy",message,undefined,res)
    } catch (error) {
        res.status(500).json({
      success: false,
      message: error.message
    });
    }
}