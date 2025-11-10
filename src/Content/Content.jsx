import React from 'react'
import Card from '../Cards/Card'

const Content = () => {
  return (
    <div className='w-[100%] h-[100%] min-h-[100vh] flex flex-row justify-center flex-wrap gap-[30px] text-white bg-blue-900 '> 
      <Card title="Front-end Developer" name="Courtney Henry" src="images-1.jpeg"/>
      <Card title="CEO" name="Elon Musk" src="images-2.jpeg"/>
      <Card title="Designer" name="Floyd Miles" src="images-3.jpeg"/>
      <Card title="Direct of product" name="Leonard Krasner" src="images-4.jpeg"/>
      <Card title="Copywriter" name="Lindsay Walton" src="images-5.jpeg"/>
      <Card title="Principal Designer" name="Olivia Smith" src="images-6.jpeg"/>

    </div>
  )
}

export default Content
