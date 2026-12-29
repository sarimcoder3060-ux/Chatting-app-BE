import User from "../Models/userModel.js"
import successResponse from "../responseHandlers/successHandler.js"



const getAllController = async (req,res) => {
       try {
           
       const body = req.body
       const user = await User.find()
        

       if(!user){
            return  res.status(404).json({
        "status": "false",
        "message": "user not found"
       })
       }

           successResponse(200,true,"get users successfully",user,undefined,res)
       } catch (error) {
         res.status(400).json({
        "status": "false",
        "message":error.message
       })
       }
}


const searchUser = async(req,res) => {
    try {
        const body = req.body

        const user = await User.findOne({username:body.username})

        if(!user){
            return  res.status(404).json({
        "status": "false",
        "message": "user not found"
       })
       }

          successResponse(200,true,"get users successfully",user,undefined,res)
    } catch (error) {
         res.status(400).json({
        "status": "false",
        "message":error.message
       })
    }
}

const getUserWithId = async(req,res) => {
    try {
        const userId = req.params.userId
        
        
    
        const user = await User.findOne({_id:userId})
        

         if(!user){
            return res.status(400).json({
                success: false,
                message: "user not found"
              });
        }
         

        successResponse(200,true,"Got chat successfulyy",user,undefined,res)
    } catch (error) {
        res.status(500).json({
      success: false,
      message: error.message
    });
    }
}


const deleteUser = async (req, res, next) => {
    try {
    const currentUser = req.user;

    // console.log(currentUser);
    await User.findByIdAndDelete(currentUser.id)
    

        successResponse(200, true, "deleted user successfully", undefined, undefined, res)
    } catch (error) {
        res.status(500).json({
      success: false,
      message: error.message
    });
    }
}


export {getAllController,searchUser,getUserWithId,deleteUser}