import type { ReactNode } from "react";

export type ButtonType= "primary" | "dashed" | "danger" | "secondary";



export type ButtonContent={
  /**Content of the button */
  buttonContent?:string,

  /**Type of the button */
  buttonType?:ButtonType,
  
  /**Function to call on Click */
  onClick?:()=>void,
}

 //buttonContent:[{buttonContent:"Back To Homepage",buttonType:'danger', onClick:()=>{window.location.href="/dashboard"}}

/** 
 * ModalPropsType defines the properties for a modal dialog:
  title: The Title of the Modal
  content: The content of the Modal 
  buttonContent: An array of button content objects, each containing:
    - buttonContent: The text to display on the button
    - buttonType: The type of the button (e.g., 'primary', 'dashed', 'danger', 'secondary')
    - onClick: The function to execute when the button is clicked

 * 
*/
export type ModalPropsType ={title:string, content?:string, buttonContent?:ButtonContent[]}



export interface ButtonProps {

  /**Type of the button (primary | dashed | danger | secondary) */
    type?:ButtonType;

    /**Function to call on Click */
    onClick?: ()=>void;

    /**Children nodes of the button */
    children: React.ReactNode;

    /**Whether the button is disabled */
    disabled?: boolean;
}


export interface ModalFormProps {

    /**Function to call on Cancel */
    onCancel?: ()=>void;
    
    /**Function to call on OK */
    onOk?: ()=>void;
    
    /**Function to call on Close */
    onClose?: ()=>void;

    /**Whether the modal is open */
    open?: boolean;

    /** Title of the modal */
    title: string;

    /** Whether to close the modal on OK */
    close?:boolean;

    /** Footer content, can be ReactNode or array of ReactNodes (Default Ok and Cancel) */
    footer?: ReactNode | ReactNode[];

    /** Children components/pages of the modal (CONTENT)*/
    children: React.ReactNode;

    /**Whether the modal has multiple pages (Default is false) */
    multi?:boolean;

    /**Whether to enable title editing */
    titleEdit?:boolean;

    /** Width of the modal (Default is Responsive) */
    width?: number | string | undefined;

    /** Callback function when title is updated (String) */
    onTitleUpdate?:(newTitle:string)=>void;
}