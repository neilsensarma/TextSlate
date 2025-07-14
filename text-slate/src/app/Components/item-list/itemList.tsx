import React from 'react'

type Props = React.PropsWithChildren<{
    title: string;
    action?: React.ReactNode;
}>

const itemList = (props: Props) => {
  return (
    <div>itemList</div>
  )
}

export default itemList;