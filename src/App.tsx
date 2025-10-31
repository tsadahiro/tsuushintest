import { useState } from 'react'
import {Button, Stack, TextField }from '@mui/material';
import { useGameConnection } from './hooks/useGameConnection';

function App() {
  const [roomName, setRoomName] = useState("");
  const [nickname, setNickname] = useState("");
  const [myMesg, setMyMesg] = useState("");
  const [allMesg, setAllMesg] = useState<string[]>([]);

  const {me, dataStream, joinRoom}:any = useGameConnection();

  function receiver(msg:string) {
    setAllMesg((prev:string[]) => {
      const box = [...prev, msg];
      console.log(box);
      return box;
    });
  }
  function send(m:string){
    dataStream.write(JSON.stringify(m))
  }
  return (
    <>
    {(me === null)? //通信路が確立していない。
    (<Stack direction={"row"}>
      <Button variant='contained'
        onClick={()=>{joinRoom(roomName,nickname,receiver)}}
      >Join</Button>
      <TextField placeholder='room'
        onChange={(e)=>{setRoomName(e.target.value)}}
      ></TextField>
      <TextField  placeholder='nickname'
        onChange={(e)=>{setNickname(e.target.value)}}    
      ></TextField>
    </Stack>
    )
    : // 通信路が確立してmeが定まっている時
    <Stack direction={"row"}>
      <TextField
        onChange={(e)=>{setMyMesg(e.target.value)}} 
      />
      <Button variant='contained' 
        onClick={()=>send(myMesg)}
      >send</Button>
      <ul>
        {allMesg.map((m)=><li>{m}</li>)}
      </ul>
    </Stack>
    }
    {roomName} {nickname}
    </>
  )
}

export default App
