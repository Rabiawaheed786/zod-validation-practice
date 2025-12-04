const { z } = require('zod');
//interfce
// Data Types
// Value validation

// phaly schemas-> parse -> <yourObject>
//---------------------------validation schema
 const nameSchema = z.object({
   name: z.string().min(4, {message: "is ma kam se kum 4 ,ye datatype string ha"}),
   // Use z.number().int() for a strict integer check (recommended Zod approach)
   age: z.number().int(), 
   email: z.email()
  
 });
  // name : string
  // -----------------------------------main object
 const myNameObject = {
    name: "noor",
    age: 10,
    email: "hel@gmail.com"
 };
//-------------------------------validation
 try {
   const result = nameSchema.parse(myNameObject);
   console.log("Validation Successful:");
   console.log(result);
  }  catch (error) {
   // Use a try...catch block to handle Zod validation errors gracefully
    console.error("Validation Failed:", error.issues);
}