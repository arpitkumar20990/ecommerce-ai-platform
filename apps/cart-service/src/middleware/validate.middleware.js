export const validate = (schema)=>{
    return(req,res,next)=>{
        const result = schema.safeParse(req.body);

        if(!result.success){
            return res.status(400).json({
                success :false,
                message: "Validation failed",
                errors : result.error.issues.map((issue)=>({
                    field : issue.path.join("."),
                    message : issue.message
                }))
            })
        }

        req.validatedBody = result.data;

        next();
    }
}

export const validateQuery = (schema) => {
  return (req, res, next) => {
    const result = schema.safeParse(req.query);

    if (!result.success) {
      return res.status(400).json({
        success: false,
        message: "Invalid query parameters",
        errors: result.error.issues
      });
    }

    req.validatedQuery = result.data;

    next();
  };
};