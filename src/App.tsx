import { useState } from 'react'
import {Button, Stack, TextField }from '@mui/material';
import { useGameConnection } from './hooks/useGameConnection';

function App() {
  const [roomName, setRoomName] = useState("");
  const [nickname, setNickname] = useState("");
  const [myMesg, setMyMesg] = useState("");
  const [allMesg, setAllMesg] = useState(["aaa"]);

  const {me, dataStream, joinRoom} = useGameConnection();

  function receiver(msg) {
    setAllMesg((prev) => {
      const box = [...prev, msg];
      console.log(box);
      return box;
    });
  }
  function send(m){
    dataStream.write(JSON.stringify(m))
  }
  return (
    <>
    {(me === null)?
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
    :
    <Stack direction={"row"}>
      <TextField
        onChange={(e)=>{setMyMesg(e.target.value)}} 
      />
      <Button variant='contained' 
        onClick={()=>send(myMesg)}
      >send</Button>
    </Stack>
    }
    {roomName} {nickname}
    </>
  )
}

export default App
