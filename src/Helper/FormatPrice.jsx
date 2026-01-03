import React from 'react'

function FormatPrice({price}) {

    const formatedPrice = new Intl.NumberFormat("en-IN",{
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 2,

    }).format(price*50);

    return (
        <span>{formatedPrice}</span>
    )
}

export default FormatPrice
