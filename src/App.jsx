import { useState, useEffect, useRef } from "react";
import { useIsMobile } from "./hooks/useIsMobile";
import AppRoutes from "./routes/AppRoutes";
import { initialPortfolioState } from "./data/portfolioData";
import Loader from "./components/ui/Loader/Loader";
import { supabase } from "./lib/supabaseClient";
const ADMIN_ID="48b7eb36-dd0a-4eac-9d2c-add417cfdfb7";
export default function App(){
 const [loading,setLoading]=useState(true),[isAdmin,setIsAdmin]=useState(false),[publicData,setPublicData]=useState(initialPortfolioState),[draft,setDraft]=useState(null),[saving,setSaving]=useState(false),[error,setError]=useState("");
 const revision=useRef(null), saved=useRef(null), queue=useRef(Promise.resolve()), recovery=useRef(location.pathname==="/reset-password"), generation=useRef(null);
 const isMobile=useIsMobile();
 useEffect(()=>{let live=true;
  const {data:sub}=supabase.auth.onAuthStateChange((event,session)=>{if(!live)return;if(event==="PASSWORD_RECOVERY"){recovery.current=true;revision.current=null;saved.current=null;setDraft(null);setSaving(false);}if(!session || event==="SIGNED_OUT"){recovery.current=false;revision.current=null;saved.current=null;setDraft(null);setSaving(false);}setIsAdmin(session?.user?.id===ADMIN_ID&&!recovery.current);});
  supabase.from("portfolio").select("data").eq("id",1).maybeSingle().then(({data,error})=>{if(!live)return;if(data?.data)setPublicData(data.data);if(error)setError(error.message);}).catch(e=>{if(live)setError(e.message);}).finally(()=>{if(live)setLoading(false);});
  return ()=>{live=false;sub.subscription.unsubscribe();};
 },[]);
 useEffect(()=>{let live=true;const gen={active:true};generation.current=gen;
  if(isAdmin){supabase.rpc("capibara_read_private").then(({data,error})=>{if(!live)return;if(error||!data?.data){setError(error?.message||"Falta contenido privado");return;}revision.current=data.revision;saved.current=JSON.stringify(data.data);setDraft(data.data);setError("");}).catch(e=>{if(live)setError(e.message);});}
  return ()=>{live=false;gen.active=false;};
 },[isAdmin]);
 useEffect(()=>{if(!isAdmin||!draft||revision.current===null)return;const snapshot=JSON.stringify(draft);const gen=generation.current;
  const timer=setTimeout(()=>{queue.current=queue.current.catch(()=>{}).then(async()=>{if(!gen?.active||gen!==generation.current||snapshot===saved.current||recovery.current)return;setSaving(true);setError("");try{const {data:next,error}=await supabase.rpc("capibara_save",{p_data:draft,p_revision:revision.current});if(error)throw error;if(!gen?.active||gen!==generation.current)return;revision.current=next;saved.current=snapshot;const result=await supabase.from("portfolio").select("data").eq("id",1).single();if(gen?.active&&gen===generation.current&&result.data?.data)setPublicData(result.data.data);if(result.error)throw result.error;}catch(e){if(gen?.active&&gen===generation.current)setError(e.message);}finally{if(gen?.active&&gen===generation.current)setSaving(false);}});},800);
  return ()=>clearTimeout(timer);
 },[draft,isAdmin]);
 const logout=async()=>{if(draft&&JSON.stringify(draft)!==saved.current){throw new Error("Hay cambios sin confirmar. Espera el guardado o exporta un respaldo antes de salir.");}const {error}=await supabase.auth.signOut();if(error)throw error;revision.current=null;saved.current=null;setDraft(null);setIsAdmin(false);};
 // Authentication is checked in LoginRoute and in the database RPCs.
 const authorize=async(value)=>{if(!value){setIsAdmin(false);return;}const {data,error}=await supabase.auth.getUser();if(!error&&data.user?.id===ADMIN_ID&&!recovery.current)setIsAdmin(true);};
 if(loading)return <Loader/>;
 const editorReady=isAdmin&&Boolean(draft);
 const current=editorReady?draft:publicData;
 return <div className="capibara-app" style={{"--fx-intensity":Math.max(.2,Math.min(1,Number(current.appearance?.intensity??85)/100))}}>
 {isAdmin&&<div role="status" className="cc-save-status">{error?`Error: ${error}`:!editorReady?"Cargando CMS privado…":saving?"Guardando…":"Autoguardado activo (comprueba la confirmación en Supabase)"}</div>}
 <AppRoutes portfolioData={current} publicData={publicData} setPortfolioData={setDraft} isAdmin={editorReady} adminLoading={isAdmin&&!editorReady} setIsAdmin={authorize} isMobile={isMobile} logout={logout} saving={saving}/>
 </div>;
}
