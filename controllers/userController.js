const User = require('../models/User');

//create User

// exports.createUser = async (req,res) =>{
//    const {name,email} = req.body;
   
//    const user = await User.create({name,email});

//    res.status(201).json({
//         success:true,
//         data:user
//    });

// }

exports.createUser = async (req, res) => {
    try {
        const { name, email } = req.body;

        if (!name || !email) {
            return res.status(400).json({
                success: false,
                message: 'Name and Email are required'
            });
        }

        const user = await User.create({ name, email });

        res.status(201).json({
            success: true,
            data: user
        });

    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};



//get user
exports.getUser = async (req,res) =>{
    const users = await User.find();

    res.json({
        success: true,
        data:users
    });
}


//update users
exports.updateUser = async (req,res) =>{
     try{
        const {name,email} = req.body;

        const user = await User.findByIdAndUpdate(
            req.params.id,
            {name,email},
            {new:true,runValidators:true}
        );

        if(!user){
            return res.status(404).json({
               success:true,
               message:'User not found'
            });
        }


        res.json({
            sucess:true,
            data:user
        });

     }catch(error){
        res.status(400).json({
            success:false,
            message:error.message
        });
     }
}


exports.deleteUser = async (req,res) => {
    try{

        const user = await User.findByIdAndDelete(req.params.id);
        if(!user){
            return res.status(404).json({
                success:false,
                message:'User not found'
            });
        }

        res.json({
            success:true,
            message:'User deleted sucessfully'
        });

    }catch(error){
       res.status(400).json({
         success: false,
         message: error.message
       });
    }
   
}


exports.getSingleUser = async (req,res) =>{
    try{
        const user = await User.findById(req.params.id);
        if(!user){
            return res.staus(404).json({
                success:false,
                message:'User not found'
            });
        }

        res.status(200).json({
            success: true,
            data:user
        });
    }catch(error){
        res.status(400).json({
            success:true,
            message:error.message
        });
    }
}