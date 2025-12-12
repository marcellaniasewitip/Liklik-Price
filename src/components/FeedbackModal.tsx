import React from 'react';

interface FeedbackModalProps {
    isOpen: boolean;
    onClose: () => void;
    messages: any[];
    loading: boolean;
}

const FeedbackModal: React.FC<FeedbackModalProps> = ({ isOpen, onClose, messages, loading }) => {
    if (!isOpen) return null;

    const formatDate = (dateString: string) => {
        const options: Intl.DateTimeFormatOptions = { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' };
        return new Date(dateString).toLocaleDateString(undefined, options);
    };

    return (
        <div className="modal-overlay" style={styles.overlay}>
            <div className="modal-content" style={styles.content}>
                <header style={styles.header}>
                    <h3 style={styles.title}>Customer Feedback ({messages.length})</h3>
                    <button onClick={onClose} style={styles.closeButton}>&times;</button>
                </header>
                
                <div className="modal-body" style={styles.body}>
                    {loading ? (
                        <p style={styles.loading}>🔄 Loading messages...</p>
                    ) : messages.length === 0 ? (
                        <p style={styles.noMessages}>🎉 No feedback messages found.</p>
                    ) : (
                        <div style={styles.messagesContainer}>
                            {messages.map((message, index) => (
                                <div key={message.submission_id} style={styles.messageCard}>
                                    <div style={styles.meta}>
                                        <span style={styles.metaItem}>ID: {message.submission_id}</span>
                                        <span style={styles.metaItem}>Date: {formatDate(message.submission_date)}</span>
                                        <span style={{ 
                                            ...styles.metaItem, 
                                            color: message.is_reviewed === 1 ? '#28a745' : '#ffc107',
                                            fontWeight: 'bold'
                                        }}>
                                            {message.is_reviewed === 1 ? '✅ Reviewed' : '⚠️ Pending'}
                                        </span>
                                    </div>
                                    <h4 style={styles.name}>{message.name} ({message.email})</h4>
                                    <p style={styles.messageText}>{message.message}</p>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                <footer style={styles.footer}>
                    <button onClick={onClose} style={styles.cancelButton}>Close</button>
                </footer>
            </div>
        </div>
    );
};

const styles: { [key: string]: React.CSSProperties } = {
    overlay: {
        position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, 
        backgroundColor: 'rgba(0, 0, 0, 0.7)', 
        display: 'flex', justifyContent: 'center', alignItems: 'flex-start',
        zIndex: 1000, overflowY: 'auto', padding: '20px 0', 
    },
    content: {
        backgroundColor: '#fff', borderRadius: '8px', 
        width: '90%', maxWidth: '800px', 
        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.3)',
        marginTop: '5vh', 
        display: 'flex', flexDirection: 'column', 
        maxHeight: '90vh', 
    },
    header: {
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        padding: '15px 20px', borderBottom: '1px solid #eee', 
    },
    title: {
        margin: 0, fontSize: '1.5rem', color: '#333',
    },
    closeButton: {
        background: 'none', border: 'none', fontSize: '1.8rem', cursor: 'pointer',
        color: '#aaa',
    },
    body: {
        padding: '20px', overflowY: 'auto', flexGrow: 1, 
    },
    loading: {
        textAlign: 'center', color: '#007bff', padding: '30px',
    },
    noMessages: {
        textAlign: 'center', color: '#6c757d', padding: '30px',
    },
    messagesContainer: {
        display: 'flex', flexDirection: 'column', gap: '15px',
    },
    messageCard: {
        border: '1px solid #ddd', borderRadius: '6px', padding: '15px', 
        backgroundColor: '#f9f9f9', 
        boxShadow: '0 1px 3px rgba(0, 0, 0, 0.05)',
    },
    meta: {
        display: 'flex', justifyContent: 'space-between', marginBottom: '8px',
        fontSize: '0.85rem', color: '#6c757d', borderBottom: '1px dotted #ddd', paddingBottom: '5px'
    },
    metaItem: {
        marginRight: '15px',
    },
    name: {
        marginTop: '0', marginBottom: '5px', fontSize: '1.1rem', color: '#343a40'
    },
    messageText: {
        margin: '0', lineHeight: 1.5, whiteSpace: 'pre-wrap', 
    },
    footer: {
        borderTop: '1px solid #eee', padding: '15px 20px', 
        textAlign: 'right',
    },
    cancelButton: {
        padding: '8px 15px', borderRadius: '4px', border: '1px solid #ccc', 
        cursor: 'pointer', backgroundColor: '#f4f4f4', color: '#333',
    }
};

export default FeedbackModal;