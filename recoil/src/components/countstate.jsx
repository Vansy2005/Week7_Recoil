import React from 'react'
import { atom } from 'recoil'

const countstate = atom({
        key:'setCount',
        default:0,

}) 

export default countstate
