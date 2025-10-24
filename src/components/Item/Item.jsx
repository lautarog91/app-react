
import"./Item.css"
export const Item = ({name,price,imageurl,description,children} ) =>  { 
    return(
         <article >
          <img src={imageurl} alt={description} />
            <h2>{name} </h2>
            <p>Precio:${price}</p>
            
           {children}
        </article>
    )
}