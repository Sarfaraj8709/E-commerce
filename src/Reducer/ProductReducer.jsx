const ProductReducer =(state, action) =>{

  switch(action.type){
     case "SET_LOADING":
        return{
          ...state,
          isLoading: true
        }
      
     case "SET_PRODUCTS":
       const featureData = action.payload.filter((curElem) => {
         return (curElem.rating.rate>='4')
       });

       return {
        ...state,
        isLoading: false,
        products: action.payload,
        featureProducts: featureData,
       }

       case "SET_ERROR":
           return{
            ...state,
            isError : true
           }

     default:
       return{
          ...state,
       }  
  }

  return state;
}

export default ProductReducer;