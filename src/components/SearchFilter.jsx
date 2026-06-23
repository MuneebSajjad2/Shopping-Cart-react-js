import React, { useState } from 'react'

const SearchFilter = ({onChangeSearch}) => {

        


  return (
    <>
    <input type='text' onChange={(e) => onChangeSearch(e.target.value)} />
      
    </>
  )
}

export default SearchFilter
