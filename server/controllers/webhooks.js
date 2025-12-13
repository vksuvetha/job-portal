import { Webhook } from "svix";
import User from "../models/User.js";
<<<<<<< HEAD
<<<<<<< HEAD

export const clerkWebHooks = async (req, res) => {
    try {
        console.log('--- CLERK WEBHOOK HIT ---'); 
        
        // 1. Create a svix instance with clerk webhook secret
        const whook = new Webhook (process.env.CLERK_WEBHOOK_SECRET)

        // 2. Verify headers 
        const payload = JSON.stringify(req.body); // Svix needs the stringified payload
        const headers = req.headers;

        // Verify the signature. This line will throw an error if verification fails, moving to the outer catch.
        await whook.verify(payload, {
            "svix-id": headers["svix-id"],
            "svix-timestamp": headers["svix-timestamp"],
            "svix-signature": headers["svix-signature"]
        })

        // 3. Getting data from request body
        const {data, type} = req.body
        console.log(`Event Type: ${type}`); 

        // 4. Switch case for different events
        switch(type) {
            case 'user.created':{
                // ** CRITICAL CHANGE: NEW TRY/CATCH BLOCK FOR DB SAVE **
                try {
                    const userData = {
                        _id:data.id,
                        email:data.email_addresses[0].email_address,
                        // Ensure name is safe in case first_name/last_name is null
                        name: (data.first_name || "") + " " + (data.last_name || ""), 
                        image:data.image_url,
                        resume:''
                    }
                    
                    console.log('Attempting to save user:', userData); 
                    
                    await User.create(userData)
                    
                    console.log(`SUCCESS: User ${data.id} saved to MongoDB!`);
                    res.status(200).json({}) // Send 200 OK after successful save
                    
                } catch (dbError) {
                    // This will catch the Mongoose-specific error (E11000, validation error, etc.)
                    console.error('*** MONGODB SAVE FAILED *** Error:', dbError.message); 
                    
                    // Send an accepted status (202) but log the error. 
                    // This tells Clerk we received it, but the operation failed internally.
                    res.status(202).json({ error: 'DB Save Failed, check Vercel logs' });
                }
                break;
            }
            
            // Note: You should also wrap the update/delete operations in try/catch blocks for robustness!
            case 'user.updated':{
                // Using a try/catch here is also good practice!
                try {
                    const userData = {
                        email:data.email_addresses[0].email_address,
                        name:data.first_name + " " + data.last_name,
                        image:data.image_url,
                    }
                    await User.findByIdAndUpdate(data.id, userData)
                    res.status(200).json({})
                } catch (error) {
                    console.error('*** MONGODB UPDATE FAILED *** Error:', error.message); 
                    res.status(202).json({ error: 'DB Update Failed, check Vercel logs' });
                }
                break;
            }
            case 'user.deleted':{
                // Using a try/catch here is also good practice!
                try {
                    await User.findByIdAndDelete(data.id)
                    res.status(200).json({})
                } catch (error) {
                    console.error('*** MONGODB DELETE FAILED *** Error:', error.message); 
                    res.status(202).json({ error: 'DB Delete Failed, check Vercel logs' });
                }
                break
            }
            default:
                // Handle unsupported events
                res.status(400).json({ error: `Unsupported event type: ${type}` });
=======
export const clerkWebHooks = async (req,res)=>{
=======

export const clerkWebHooks = async (req, res) => {
>>>>>>> 82a919a (Feat: Implement robust error handling in clerk webhook for Mongoose debugging)
    try {
        console.log('--- CLERK WEBHOOK HIT ---'); 
        
        // 1. Create a svix instance with clerk webhook secret
        const whook = new Webhook (process.env.CLERK_WEBHOOK_SECRET)

        // 2. Verify headers 
        const payload = JSON.stringify(req.body); // Svix needs the stringified payload
        const headers = req.headers;

        // Verify the signature. This line will throw an error if verification fails, moving to the outer catch.
        await whook.verify(payload, {
            "svix-id": headers["svix-id"],
            "svix-timestamp": headers["svix-timestamp"],
            "svix-signature": headers["svix-signature"]
        })

        // 3. Getting data from request body
        const {data, type} = req.body
        console.log(`Event Type: ${type}`); 

        // 4. Switch case for different events
        switch(type) {
            case 'user.created':{
                // ** CRITICAL CHANGE: NEW TRY/CATCH BLOCK FOR DB SAVE **
                try {
                    const userData = {
                        _id:data.id,
                        email:data.email_addresses[0].email_address,
                        // Ensure name is safe in case first_name/last_name is null
                        name: (data.first_name || "") + " " + (data.last_name || ""), 
                        image:data.image_url,
                        resume:''
                    }
                    
                    console.log('Attempting to save user:', userData); 
                    
                    await User.create(userData)
                    
                    console.log(`SUCCESS: User ${data.id} saved to MongoDB!`);
                    res.status(200).json({}) // Send 200 OK after successful save
                    
                } catch (dbError) {
                    // This will catch the Mongoose-specific error (E11000, validation error, etc.)
                    console.error('*** MONGODB SAVE FAILED *** Error:', dbError.message); 
                    
                    // Send an accepted status (202) but log the error. 
                    // This tells Clerk we received it, but the operation failed internally.
                    res.status(202).json({ error: 'DB Save Failed, check Vercel logs' });
                }
                break;
            }
            
            // Note: You should also wrap the update/delete operations in try/catch blocks for robustness!
            case 'user.updated':{
                // Using a try/catch here is also good practice!
                try {
                    const userData = {
                        email:data.email_addresses[0].email_address,
                        name:data.first_name + " " + data.last_name,
                        image:data.image_url,
                    }
                    await User.findByIdAndUpdate(data.id, userData)
                    res.status(200).json({})
                } catch (error) {
                    console.error('*** MONGODB UPDATE FAILED *** Error:', error.message); 
                    res.status(202).json({ error: 'DB Update Failed, check Vercel logs' });
                }
                break;
            }
            case 'user.deleted':{
                // Using a try/catch here is also good practice!
                try {
                    await User.findByIdAndDelete(data.id)
                    res.status(200).json({})
                } catch (error) {
                    console.error('*** MONGODB DELETE FAILED *** Error:', error.message); 
                    res.status(202).json({ error: 'DB Delete Failed, check Vercel logs' });
                }
                break
            }
            default:
<<<<<<< HEAD
>>>>>>> 336f526 (First Commit)
=======
                // Handle unsupported events
                res.status(400).json({ error: `Unsupported event type: ${type}` });
>>>>>>> 82a919a (Feat: Implement robust error handling in clerk webhook for Mongoose debugging)
                break;
        }

    }
    catch (error) {
<<<<<<< HEAD
<<<<<<< HEAD
        // This outer catch block handles Svix signature verification errors.
        console.error('*** WEBHOOK VERIFICATION FAILED *** Error:', error.message);
        res.status(400).json({successs:false, message:'Webhook Verification Failed'}) 
=======
         console.log(error.message);
        res.json({successs:false,message:'Webhooks Error'})
    
        
>>>>>>> 336f526 (First Commit)
=======
        // This outer catch block handles Svix signature verification errors.
        console.error('*** WEBHOOK VERIFICATION FAILED *** Error:', error.message);
        res.status(400).json({successs:false, message:'Webhook Verification Failed'}) 
>>>>>>> 82a919a (Feat: Implement robust error handling in clerk webhook for Mongoose debugging)
    }
}