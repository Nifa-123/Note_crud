import React from 'react'
import { Table,TableBody, TableCell, TableHead, TableHeadCell, TableRow } from "flowbite-react";
const Note = () => {
  return (
    <div>
        <div className='d-flex justify-content-center mt-5 width-50'>
           <input  placeholder='Take your notes' type="text" />
            <button className='btn btn-primary'>Create</button>
        </div>
        
        
          <div className="overflow-x-auto d-flex justify-content-center mt-5">
      <Table>
        <TableHead>
          <TableRow>
            <TableHeadCell>Title</TableHeadCell>
            <TableHeadCell>Content</TableHeadCell>
            <TableHeadCell>Creation date</TableHeadCell>
            <TableHeadCell>Last modified date</TableHeadCell>
            <TableHeadCell>Category</TableHeadCell>
          </TableRow>
        </TableHead>
        <TableBody className="divide-y">
          <TableRow className="bg-white dark:border-gray-700 dark:bg-gray-800">
            <TableCell className="whitespace-nowrap font-medium text-gray-900 dark:text-white ms-2">
              Lorem 
            </TableCell>
            <TableCell>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quam iure aliquam consequuntur culpa voluptas, distinctio iusto deserunt velit quisquam ratione porro sequi corrupti autem qui quas reprehenderit voluptatem omnis? Nulla!</TableCell>
            <TableCell>20-05-25</TableCell>
            <TableCell>14-07-25</TableCell>
            <TableCell>Casual Note</TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </div>
            
<div className='d-flex justify-content-center ms-2 container mt-5'>
            <button className='btn btn-warning'>Edit</button>
            <button className='btn btn-danger'>Delete</button>
        </div>
    </div>
  )
}

export default Note