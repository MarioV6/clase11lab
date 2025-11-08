import { Entity } from 'aframe-react'
import React from 'react'
import 'aframe'


interface HelloNameProps {
  name: string
}

const HelloName: React.FC<HelloNameProps> = ({ name }) => {
  return (
    <Entity
    id= "info"
    visible={false}
      text={{
        value: `${name}`,
        align: 'center',
        color: 'orange',
        width: "4",
      }}
      position={{ x: 0, y: 3, z: -2 }}
    />
  )
}

export default HelloName
