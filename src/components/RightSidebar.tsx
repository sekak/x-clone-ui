import { Menu, MoreHorizontal, Search } from 'lucide-react'
import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from './ui/card'
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar'
import { Button } from './ui/button'

function RightSidebar() {
  return (
    <div className='pl-8 sticky top-0 flex flex-col border-l-1 border-muted h-screen p-2'>
      <div className=' bg-black'>
        <div className='flex text-sm items-center gap-2 border-2 border-muted rounded-full px-4 py-2'>
          <Search className='text-muted-foreground' size={16} /> <input type='text' placeholder='Search' className='border-none outline-none placeholder:text-foreground' />
        </div>
      </div>
      <div className='mt-4'>
        <Card className='bg-transparent py-4'>
          <CardHeader>
            <CardTitle className='text-lg font-bold '>What’s happening</CardTitle>
          </CardHeader>
          <CardContent className='hover:bg-muted/40 py-1'>
            <div className='flex items-center justify-between'>
              <span className='text-muted-foreground text-sm'>Trending in Morocco</span>
              <MoreHorizontal className='text-muted-foreground' size={16}/>
            </div>
            <p className='text-muted-foreground text-sm'>#morocco</p>
            <span className='text-muted-foreground text-sm'>@morocco</span>
          </CardContent>
          <CardContent className='hover:bg-muted/40 py-1'>
            <div className='flex items-center justify-between'>
              <span className='text-muted-foreground text-sm'>Trending in Morocco</span>
              <MoreHorizontal className='text-muted-foreground' size={16}/>
            </div>
            <p className='text-muted-foreground text-sm'>#morocco</p>
            <span className='text-muted-foreground text-sm'>@morocco</span>
          </CardContent>
          <CardContent className='hover:bg-muted/40 py-1'>
            <div className='flex items-center justify-between'>
              <span className='text-muted-foreground text-sm'>Trending in Morocco</span>
              <MoreHorizontal className='text-muted-foreground' size={16}/>
            </div>
            <p className='text-muted-foreground text-sm'>#morocco</p>
            <span className='text-muted-foreground text-sm'>@morocco</span>
          </CardContent>
          <CardContent>
            <span className='text-blue-500 text-sm'>Show More</span>
          </CardContent>
        </Card>
        
        <Card className='bg-transparent mt-4 py-4'>
          <CardHeader>
            <CardTitle>Who to follow</CardTitle>
          </CardHeader>
          <CardContent className='hover:bg-muted/40 py-2'>
            <div className='flex items-center justify-between'>
              <div className='flex items-center gap-2'>
                <Avatar>
                  <AvatarImage src="https://github.com/shadcn.png" />
                  <AvatarFallback>CN</AvatarFallback>
                </Avatar>
                <div>
                  <p className='font-semibold'>Shadcn</p>
                  <p className='text-muted-foreground text-sm'>@shadcn</p>
                </div>
              </div>
              <Button className='rounded-full'>Follow</Button>
            </div>
          </CardContent>
          <CardContent className='hover:bg-muted/40 py-2'>
            <div className='flex items-center justify-between'>
              <div className='flex items-center gap-2'>
                <Avatar>
                  <AvatarImage src="https://github.com/vercel.png" />
                  <AvatarFallback>CN</AvatarFallback>
                </Avatar>
                <div>
                  <p className='font-semibold'>Vercel</p>
                  <p className='text-muted-foreground text-sm'>@vercel</p>
                </div>
              </div>
              <Button className='rounded-full'>Follow</Button>
            </div>
          </CardContent>
          <CardContent>
            <span className='text-blue-500 text-sm'>Show More</span>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

export default RightSidebar
