const Recipes = require("../models/recipe");

const getRecipes = async(req,res)=>{
    const recipes = await Recipes.find();
    return res.json({recipes}).status(201);
}

const getRecipe = async(req,res)=>{
    const recipes = await Recipes.findById(req.params.id);
    return res.json(recipes).status(201)
}

const addRecipe = async(req,res)=>{
    console.log(req.user)
    const {title,ingredients,instructions,time} = req.body;
    if(!title || !ingredients || !instructions){
        return res.json({message:"Required fields can't be empty"}).status(404);
    }

    const newRecipe = new Recipes({title,ingredients,instructions,time,createdBy:req.user.id});
    const response = await newRecipe.save();
    return res.json({response}).status(201)
}

const editRecipe = async(req,res)=>{
    // const {title,ingredients,instructions,time} = req.body;
    let recipe = await Recipes.findById(req.params.id);
    try{
        if(recipe){
            await Recipes.findByIdAndUpdate(req.params.id,req.body);
            return res.json({message:"Data updated"}).status(201);
        }
    }
    catch(err){
        return res.json({message:"error"}).status(404)
    }
    
}

const deleteRecipe = async(req,res)=>{
    try{
        await Recipes.findByIdAndDelete(req.params.id);
        res.json({status:"ok"}).status(201);
    }
    catch(err){
        res.json({status:"Something else wrong"}).status(401);
    }
}

module.exports={getRecipes,getRecipe,addRecipe,editRecipe,deleteRecipe};