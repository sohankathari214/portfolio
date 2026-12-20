import {ImageResponse} from 'next/og';
export const alt='Sohan Kathari — Computer science at Carnegie Mellon';
export const size={width:1200,height:630};
export const contentType='image/png';
export default function Image(){return new ImageResponse(<div style={{background:'#151411',color:'#f4eee3',width:'100%',height:'100%',display:'flex',flexDirection:'column',justifyContent:'center',padding:80}}><div style={{fontSize:22,color:'#e9bd7c',marginBottom:30}}>SELECTED ENGINEERING WORK</div><div style={{fontSize:80,letterSpacing:-4}}>Sohan Kathari</div><div style={{fontSize:32,color:'#c7beae',marginTop:24}}>Computer science at Carnegie Mellon.</div><div style={{fontSize:22,color:'#c7beae',marginTop:60}}>Healthcare search · Autonomous racing · Speech feedback</div></div>,size);}
