declare namespace Public {
    export interface BasicInfo {
        public: boolean;
    }

    export interface AllInfo extends BasicInfo {}
  
    export interface PublicStore extends BasicInfo {
        setPublic: (value: boolean) => void;
        getPublic: () => boolean;
    }
}