
import React from "react";
import type { ButtonProps, ModalFormProps } from "../utilities/ButtonCompo";
import "../styles/SelfBtn.css";
import {useState, useEffect} from "react";


export const SelfButton: React.FC<ButtonProps> = ({type= "primary",onClick, children, disabled=false})=>{

    return (
        <button className={`btn ${type}`} onClick={onClick} disabled={disabled}>
            {children}
        </button>
    )
}



export const ModalForm: React.FC<ModalFormProps> &{Page: React.FC<{children : React.ReactNode}>}= ({title,onOk,onCancel,children,footer, open,multi, titleEdit=false, onTitleUpdate})=>{
    const [visible, setVisible] = useState(false);
    const [page, setPage] = useState<number>(0);
    const [titleEditable, setTitleEditable] = useState(false);
      const [titleState, setTitle] = useState(title);


    useEffect(()=>{
        if (open){
            setVisible(true)
            setPage(0)
        } 
        else{
            const timer= setTimeout(()=> setVisible(false),300)
            return ()=> clearTimeout(timer)
        } 
    },[open])

        useEffect(() => {
        setTitle(title);
    }, [title]);

    
    const handleUpdateTitle = async() => {
        if(onTitleUpdate){

            onTitleUpdate(titleState);
        }
    }


    if (!visible) return null;
        const pages =React.Children.toArray(children);
    
    return (
            <div className={`ModalOverlay ${open? "fade-in" : "fade-out"}`} >
                <div className={`ModalForm ${open? "pop-in" : "pop-out"}`}>
                    
                        <div>

                        {titleEditable && titleEdit ? (<input type="text" value={titleState} className="title-input" onChange={(e) => setTitle(e.target.value)} onBlur={() => {setTitleEditable(false), handleUpdateTitle()}} />) 
                        
                        : ( 
                        <div className="title-row">
                            {titleEdit && (<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="lucide lucide-pencil-icon lucide-pencil edit-icon" onClick={() => setTitleEditable(true)}>
                                            <path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/>
                                            <path d="m15 5 4 4"/>
                                           </svg>)}
                            <h1 className="title-text" onDoubleClick={() => setTitleEditable(true)}>{title}</h1> 
                        
                        </div>)}
                        {titleEdit && (<p className="edit-tip">Double Click to Edit Title</p>)}
                        
                        <div>{pages[page]}</div>
                    
                    
                    </div>
                    <div className="ModalFooter">
                        {footer || footer ==="".trim() ?(
                            React.Children.toArray(footer).map((it, idx)=>(
                            <>
                                <span key={idx}>{it}</span>
                                {multi && (
                                    page>0 ? <>
                                        <SelfButton onClick={()=>setPage(page-1)} type="secondary"> Previous </SelfButton>
                                        
                                    </>: page < pages.length -1 ? (
                                        <SelfButton onClick={()=>setPage(page+1)} type="secondary"> Next </SelfButton>
                                    ):null
                                )}
                            </>
                            ))  
                        ):(
                            <>
                                <SelfButton onClick={onOk} type="primary" > OK</SelfButton>
                                <SelfButton onClick={onCancel} type="secondary" > Cancel</SelfButton>
                            </>
                        )}
                    </div>
            </div>
        </div>
       
    )
}


ModalForm.Page = ({ children }) => <>{children}</>;