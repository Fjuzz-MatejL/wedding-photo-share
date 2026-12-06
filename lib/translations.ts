export const translations = {
  en: {
    // Hero
    shareTheLove: "Share the Love",
    captureAndShare: "Capture and share your favorite moments from our special day. Upload your photos and celebrate with us.",
    
    // Name entry
    enterYourName: "Enter your name",
    yourNamePlaceholder: "Your name",
    continue: "Continue",
    
    // Gallery
    weddingGallery: "Wedding Gallery",
    allPhotos: "All Photos",
    myUploads: "My Uploads",
    noPhotosYet: "No photos yet. Be the first to share!",
    youHaventUploaded: "You haven't uploaded any photos yet.",
    
    // Upload
    uploadPhotos: "Upload Photos",
    selectPhotos: "Select photos",
    dragAndDrop: "Drag and drop photos here or click to select",
    takePhoto: "Take Photo / Video",
    uploading: "Uploading...",
    upload: "Upload",
    uploadNPhotos: "Upload {{count}} Photo",
    uploadNPhotos_plural: "Upload {{count}} Photos",
    
    // Photo card
    sharedBy: "Shared by",
    
    // Carousel
    comments: "Comments",
    noCommentsYet: "No comments yet",
    postComment: "Post",
    yourName: "Your name",
    addComment: "Add a comment...",
    
    // Download
    downloadAll: "Download All",
    selectAll: "Select All",
    photoSelected: "photo selected",
    photosSelected: "photos selected",
    clear: "Clear",
    
    // Delete
    deletePhoto: "Delete photo",
    confirmDelete: "Are you sure you want to delete this photo?",
    youCanOnlyDeleteYourOwn: "You can only delete your own photos.",
    
    // Reactions
    like: "Like",
    
    // Errors
    uploadFailed: "Failed to upload photos. Please try again.",
    deleteFailed: "Failed to delete photo",
    downloadFailed: "Failed to download photo",
  },
  it: {
    // Hero
    shareTheLove: "Condividi l'Amore",
    captureAndShare: "Cattura e condividi i tuoi momenti più belli di questo giorno speciale. Carica le tue foto e festeggia con noi.",
    
    // Name entry
    enterYourName: "Inserisci il tuo nome",
    yourNamePlaceholder: "Il tuo nome",
    continue: "Continua",
    
    // Gallery
    weddingGallery: "Galleria del Matrimonio",
    allPhotos: "Tutte le Foto",
    myUploads: "Le Mie Foto",
    noPhotosYet: "Ancora nessuna foto. Sii il primo a condividere!",
    youHaventUploaded: "Non hai ancora caricato nessuna foto.",
    
    // Upload
    uploadPhotos: "Carica Foto",
    selectPhotos: "Seleziona foto",
    dragAndDrop: "Trascina e rilascia le foto qui o clicca per selezionare",
    takePhoto: "Scatta Foto / Video",
    uploading: "Caricamento...",
    upload: "Carica",
    uploadNPhotos: "Carica {{count}} Foto",
    uploadNPhotos_plural: "Carica {{count}} Foto",
    
    // Photo card
    sharedBy: "Condiviso da",
    
    // Carousel
    comments: "Commenti",
    noCommentsYet: "Nessun commento ancora",
    postComment: "Pubblica",
    yourName: "Il tuo nome",
    addComment: "Aggiungi un commento...",
    
    // Download
    downloadAll: "Scarica Tutto",
    selectAll: "Seleziona Tutto",
    photoSelected: "foto selezionata",
    photosSelected: "foto selezionate",
    clear: "Cancella",
    
    // Delete
    deletePhoto: "Elimina foto",
    confirmDelete: "Sei sicuro di voler eliminare questa foto?",
    youCanOnlyDeleteYourOwn: "Puoi eliminare solo le tue foto.",
    
    // Reactions
    like: "Mi piace",
    
    // Errors
    uploadFailed: "Caricamento fallito. Riprova per favore.",
    deleteFailed: "Eliminazione fallita",
    downloadFailed: "Download fallito",
  },
  sk: {
    // Hero
    shareTheLove: "Svadba očami našich hostí",
    captureAndShare: "Zachyťte a zdieľajte svoje najobľúbenejšie momenty z nášho výnimočného dňa. Nahrajte svoje fotky a oslavujte s nami.",
    
    // Name entry
    enterYourName: "Zadajte svoje meno",
    yourNamePlaceholder: "Vaše meno",
    continue: "Pokračovať",
    
    // Gallery
    weddingGallery: "Svadobná galéria",
    allPhotos: "Všetky fotky",
    myUploads: "Moje fotky",
    noPhotosYet: "Zatiaľ tu nie sú žiadne fotky. Buďte prví, kto ich pridá!",
    youHaventUploaded: "Zatiaľ ste nenahrali žiadne fotky.",
    
    // Upload
    uploadPhotos: "Nahrať fotky",
    selectPhotos: "Vybrať fotky",
    dragAndDrop: "Pretiahnite fotky sem alebo kliknite pre výber",
    takePhoto: "Odfotiť / Nahrať video",
    uploading: "Nahrávam...",
    upload: "Nahrať",
    uploadNPhotos: "Nahrať {{count}} fotku",
    uploadNPhotos_plural: "Nahrať {{count}} fotiek",
    
    // Photo card
    sharedBy: "Zdieľal/a",
    
    // Carousel
    comments: "Komentáre",
    noCommentsYet: "Zatiaľ žiadne komentáre",
    postComment: "Odoslať",
    yourName: "Vaše meno",
    addComment: "Pridať komentár...",
    
    // Download
    downloadAll: "Stiahnuť všetko",
    selectAll: "Vybrať všetko",
    photoSelected: "vybratá fotka",
    photosSelected: "vybratých fotiek",
    clear: "Zrušiť výber",
    
    // Delete
    deletePhoto: "Vymazať fotku",
    confirmDelete: "Naozaj chcete vymazať túto fotku?",
    youCanOnlyDeleteYourOwn: "Vymazať môžete iba svoje vlastné fotky.",
    
    // Reactions
    like: "Páči sa mi",
    
    // Errors
    uploadFailed: "Nepodarilo sa nahrať fotky. Skúste to prosím znova.",
    deleteFailed: "Nepodarilo sa vymazať fotku",
    downloadFailed: "Nepodarilo sa stiahnuť fotku",
  },
};

export type Language = keyof typeof translations;
export type TranslationKey = keyof typeof translations.en;
