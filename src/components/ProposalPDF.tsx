'use client';

import { 
  Document, 
  Page, 
  Text, 
  View, 
  StyleSheet, 
  PDFDownloadLink,
  Font
} from '@react-pdf/renderer';
import { ProposalData } from '@/lib/types';

// Register a clean font
Font.register({
  family: 'Helvetica',
  fonts: [
    { src: 'https://cdn.jsdelivr.net/npm/@canvas-fonts/helvetica@1.0.4/Helvetica.ttf' }
  ]
});

const styles = StyleSheet.create({
  page: { padding: 40, fontFamily: 'Helvetica', backgroundColor: '#fff', color: '#333' },
  header: { marginBottom: 30, borderBottomWidth: 2, borderBottomColor: '#3b82f6', paddingBottom: 10 },
  title: { fontSize: 28, fontWeight: 'bold', color: '#1e3a8a' },
  subtitle: { fontSize: 12, color: '#666', marginTop: 4 },
  section: { marginTop: 20, marginBottom: 10 },
  sectionTitle: { fontSize: 16, fontWeight: 'bold', color: '#3b82f6', textTransform: 'uppercase', marginBottom: 10 },
  text: { fontSize: 11, lineHeight: 1.6, marginBottom: 8 },
  bold: { fontWeight: 'bold' },
  card: { padding: 12, backgroundColor: '#f8fafc', borderRadius: 6, marginBottom: 10, borderLeftWidth: 3, borderLeftColor: '#cbd5e1' },
  table: { display: 'flex', width: 'auto', marginTop: 10, borderStyle: 'solid', borderWidth: 1, borderColor: '#e2e8f0' },
  tableRow: { flexDirection: 'row', borderBottomWidth: 1, borderBottomColor: '#e2e8f0' },
  tableColHeader: { backgroundColor: '#f1f5f9', padding: 8, flex: 1 },
  tableCol: { padding: 8, flex: 1 },
  tableCellHeader: { fontSize: 10, fontWeight: 'bold' },
  tableCell: { fontSize: 9 }
});

export const ProposalPDF = ({ data }: { data: ProposalData }) => (
  <Document>
    <Page size="A4" style={styles.page}>
      <View style={styles.header}>
        <Text style={styles.title}>{data.executiveSummary.proposedSolution}</Text>
        <Text style={styles.subtitle}>Statement of Work & Proprosal | Topcoder Delivery Model</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Executive Summary</Text>
        <View style={styles.card}>
          <Text style={[styles.text, styles.bold]}>Client Problem:</Text>
          <Text style={styles.text}>{data.executiveSummary.clientProblem}</Text>
        </View>
        <View style={styles.card}>
          <Text style={[styles.text, styles.bold]}>Proposed Solution:</Text>
          <Text style={styles.text}>{data.executiveSummary.proposedSolution}</Text>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Technical Approach</Text>
        <Text style={styles.text}>{data.technicalApproach.architecture}</Text>
        <Text style={[styles.text, styles.bold]}>Tech Stack: {data.technicalApproach.techStack.join(', ')}</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Challenge Structure</Text>
        <View style={styles.table}>
          <View style={styles.tableRow}>
            <View style={styles.tableColHeader}><Text style={styles.tableCellHeader}>Phase</Text></View>
            <View style={styles.tableColHeader}><Text style={styles.tableCellHeader}>Challenge</Text></View>
            <View style={styles.tableColHeader}><Text style={styles.tableCellHeader}>Type</Text></View>
          </View>
          {data.challengeStructure.map((c, i) => (
            <View key={i} style={styles.tableRow}>
              <View style={styles.tableCol}><Text style={styles.tableCell}>{c.phase}</Text></View>
              <View style={styles.tableCol}><Text style={styles.tableCell}>{c.challenge}</Text></View>
              <View style={styles.tableCol}><Text style={styles.tableCell}>{c.type}</Text></View>
            </View>
          ))}
        </View>
      </View>
    </Page>
  </Document>
);
