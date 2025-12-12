export interface PageContent {
    
    /* The unique identifier for the page content (e.g., 'about_us', 'homepage_hero'). */
    page_key: string;
    
    /* The title of the content section. */
    title: string;
    
    /* The main body of the content */
    body: string;
    
    /* The timestamp of the last time the content was updated. */
    last_updated: string; 
}