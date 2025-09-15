
export type imageFileType = {
  file: File;
  width: number;
  height: number;
  url: string;
  sensitive?: boolean; 
  aspectRatio?: 'original' | 'wide' | 'square';
  previewImg?: string;
  x?: number;
  y?: number;
  zoom?: number;
};

export type ModalType = {
    imageFile: imageFileType | null;
    open: boolean;
    setOpen: (open: boolean) => void;
    setImageFile: (props: imageFileType | null) => void;
};

export type InterActionType = {
    text: string;
    imageFile: imageFileType | null;
    setImageFile: (props: imageFileType | null) => void;
    handleSubmit: () => void;
};
