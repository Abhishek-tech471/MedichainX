import { ShieldAlert, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
export default function AccessDenied(){const navigate=useNavigate();return <div className="page-wrap"><div className="empty-state" style={{padding:48,textAlign:'center'}}><ShieldAlert size={48} style={{margin:'0 auto 16px',color:'#dc2626'}}/><h2>Access restricted</h2><p>Your current demo role does not have permission to access this module.</p><button className="btn btn-primary" onClick={()=>navigate(-1)}><ArrowLeft size={16}/> Go back</button></div></div>}
