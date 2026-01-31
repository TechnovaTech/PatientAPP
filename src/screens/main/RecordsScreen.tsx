import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Card } from '../../components/ui/Card';
import { PrimaryButton } from '../../components/ui/PrimaryButton';
import { COLORS, SPACING, FONT_SIZES, BORDER_RADIUS } from '../../utils/theme';

const RecordsScreen: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'Prescriptions', 'Lab Reports', 'X-Rays', 'Consultations'];

  const records = [
    {
      id: '1',
      title: 'Blood Test Report',
      category: 'Lab Reports',
      date: '2024-01-15',
      doctor: 'Dr. Sarah Johnson',
      type: 'pdf',
      size: '2.3 MB',
      status: 'Normal'
    },
    {
      id: '2',
      title: 'Cardiology Prescription',
      category: 'Prescriptions',
      date: '2024-01-10',
      doctor: 'Dr. Sarah Johnson',
      type: 'pdf',
      size: '1.1 MB',
      status: 'Active'
    },
    {
      id: '3',
      title: 'Chest X-Ray',
      category: 'X-Rays',
      date: '2024-01-08',
      doctor: 'Dr. Michael Chen',
      type: 'image',
      size: '5.2 MB',
      status: 'Clear'
    },
    {
      id: '4',
      title: 'Consultation Notes',
      category: 'Consultations',
      date: '2024-01-05',
      doctor: 'Dr. Emily Davis',
      type: 'pdf',
      size: '0.8 MB',
      status: 'Completed'
    },
    {
      id: '5',
      title: 'Diabetes Medication',
      category: 'Prescriptions',
      date: '2024-01-03',
      doctor: 'Dr. James Wilson',
      type: 'pdf',
      size: '1.5 MB',
      status: 'Active'
    }
  ];

  const filteredRecords = records.filter(record => 
    selectedCategory === 'All' || record.category === selectedCategory
  );

  const getFileIcon = (type: string) => {
    switch (type) {
      case 'pdf':
        return 'document-text';
      case 'image':
        return 'image';
      default:
        return 'document';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'normal':
      case 'clear':
      case 'completed':
        return COLORS.success;
      case 'active':
        return COLORS.primary;
      case 'pending':
        return COLORS.warning;
      case 'abnormal':
      case 'critical':
        return COLORS.error;
      default:
        return COLORS.textMuted;
    }
  };

  const handleRecordPress = (record: any) => {
    Alert.alert(
      record.title,
      `Doctor: ${record.doctor}\nDate: ${record.date}\nStatus: ${record.status}`,
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'View', onPress: () => Alert.alert('Opening', `Opening ${record.title}`) },
        { text: 'Share', onPress: () => Alert.alert('Sharing', `Sharing ${record.title}`) }
      ]
    );
  };

  const handleUpload = () => {
    Alert.alert(
      'Upload Document',
      'Choose document type to upload',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Take Photo', onPress: () => Alert.alert('Camera', 'Opening camera...') },
        { text: 'Choose File', onPress: () => Alert.alert('File Picker', 'Opening file picker...') }
      ]
    );
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Medical Records</Text>
        <TouchableOpacity onPress={handleUpload}>
          <Ionicons name="add-circle" size={28} color={COLORS.primary} />
        </TouchableOpacity>
      </View>

      {/* Categories Filter */}
      <View style={styles.categoriesWrapper}>
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          style={styles.categoriesContainer}
          contentContainerStyle={styles.categoriesContent}
        >
          {categories.map((category) => (
            <TouchableOpacity
              key={category}
              style={[
                styles.categoryChip,
                selectedCategory === category && styles.selectedCategoryChip
              ]}
              onPress={() => setSelectedCategory(category)}
              activeOpacity={0.7}
            >
              <Text style={[
                styles.categoryText,
                selectedCategory === category && styles.selectedCategoryText
              ]}>
                {category}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Upload Section */}
      <Card style={styles.uploadCard}>
        <View style={styles.uploadHeader}>
          <Ionicons name="cloud-upload" size={24} color={COLORS.primary} />
          <Text style={styles.uploadTitle}>Upload New Document</Text>
        </View>
        <Text style={styles.uploadDescription}>
          Upload prescriptions, lab reports, or any medical documents
        </Text>
        <PrimaryButton
          title="Upload Document"
          onPress={handleUpload}
          style={styles.uploadButton}
        />
      </Card>

      {/* Records List */}
      <ScrollView style={styles.recordsList} showsVerticalScrollIndicator={false}>
        <Text style={styles.sectionTitle}>
          {selectedCategory === 'All' ? 'All Records' : selectedCategory} ({filteredRecords.length})
        </Text>
        
        {filteredRecords.map((record) => (
          <TouchableOpacity
            key={record.id}
            onPress={() => handleRecordPress(record)}
          >
            <Card style={styles.recordCard}>
              <View style={styles.recordInfo}>
                <View style={styles.fileIcon}>
                  <Ionicons 
                    name={getFileIcon(record.type) as any} 
                    size={24} 
                    color={COLORS.primary} 
                  />
                </View>
                
                <View style={styles.recordDetails}>
                  <Text style={styles.recordTitle}>{record.title}</Text>
                  <Text style={styles.recordDoctor}>Dr. {record.doctor}</Text>
                  <View style={styles.recordMeta}>
                    <Text style={styles.recordDate}>{record.date}</Text>
                    <Text style={styles.recordSize}>{record.size}</Text>
                  </View>
                </View>
                
                <View style={styles.recordActions}>
                  <View style={[
                    styles.statusBadge,
                    { backgroundColor: getStatusColor(record.status) }
                  ]}>
                    <Text style={styles.statusText}>{record.status}</Text>
                  </View>
                  <TouchableOpacity style={styles.moreButton}>
                    <Ionicons name="ellipsis-vertical" size={20} color={COLORS.textMuted} />
                  </TouchableOpacity>
                </View>
              </View>
            </Card>
          </TouchableOpacity>
        ))}

        {filteredRecords.length === 0 && (
          <Card style={styles.emptyCard}>
            <Ionicons name="document-outline" size={48} color={COLORS.textMuted} />
            <Text style={styles.emptyTitle}>No Records Found</Text>
            <Text style={styles.emptyDescription}>
              No {selectedCategory.toLowerCase()} records available. Upload your first document to get started.
            </Text>
          </Card>
        )}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.lg,
    paddingTop: SPACING.xxl,
    backgroundColor: COLORS.card,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  headerTitle: {
    fontSize: FONT_SIZES.xl,
    fontWeight: 'bold',
    color: COLORS.textPrimary,
  },
  categoriesWrapper: {
    backgroundColor: COLORS.card,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  categoriesContainer: {
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.md,
    backgroundColor: COLORS.card,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  categoriesContent: {
    paddingRight: SPACING.md,
  },
  categoryChip: {
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
    marginRight: SPACING.md,
    backgroundColor: COLORS.background,
    borderRadius: BORDER_RADIUS.full,
    borderWidth: 2,
    borderColor: COLORS.border,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    minWidth: 90,
    alignItems: 'center',
    transform: [{ scale: 1 }],
  },
  selectedCategoryChip: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
    shadowColor: COLORS.primary,
    shadowOpacity: 0.3,
    elevation: 6,
    transform: [{ scale: 1.05 }],
  },
  categoryText: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.textPrimary,
    fontWeight: '600',
    textAlign: 'center',
  },
  selectedCategoryText: {
    color: COLORS.card,
    fontWeight: 'bold',
  },
  uploadCard: {
    margin: SPACING.md,
    alignItems: 'center',
    backgroundColor: '#F0F9FF',
    borderColor: COLORS.primary,
    borderWidth: 1,
    borderStyle: 'dashed',
  },
  uploadHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.sm,
  },
  uploadTitle: {
    fontSize: FONT_SIZES.md,
    fontWeight: '600',
    color: COLORS.textPrimary,
    marginLeft: SPACING.sm,
  },
  uploadDescription: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.textMuted,
    textAlign: 'center',
    marginBottom: SPACING.md,
  },
  uploadButton: {
    paddingHorizontal: SPACING.xl,
  },
  recordsList: {
    flex: 1,
    paddingHorizontal: SPACING.md,
  },
  sectionTitle: {
    fontSize: FONT_SIZES.lg,
    fontWeight: '600',
    color: COLORS.textPrimary,
    marginBottom: SPACING.md,
  },
  recordCard: {
    marginBottom: SPACING.sm,
  },
  recordInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  fileIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: COLORS.background,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: SPACING.md,
  },
  recordDetails: {
    flex: 1,
  },
  recordTitle: {
    fontSize: FONT_SIZES.md,
    fontWeight: '600',
    color: COLORS.textPrimary,
    marginBottom: SPACING.xs,
  },
  recordDoctor: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.textMuted,
    marginBottom: SPACING.sm,
  },
  recordMeta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  recordDate: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.textMuted,
  },
  recordSize: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.textMuted,
  },
  recordActions: {
    alignItems: 'flex-end',
  },
  statusBadge: {
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.xs,
    borderRadius: BORDER_RADIUS.sm,
    marginBottom: SPACING.sm,
  },
  statusText: {
    fontSize: FONT_SIZES.xs,
    color: COLORS.card,
    fontWeight: '600',
  },
  moreButton: {
    padding: SPACING.xs,
  },
  emptyCard: {
    alignItems: 'center',
    paddingVertical: SPACING.xxl,
  },
  emptyTitle: {
    fontSize: FONT_SIZES.lg,
    fontWeight: '600',
    color: COLORS.textPrimary,
    marginTop: SPACING.md,
    marginBottom: SPACING.sm,
  },
  emptyDescription: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.textMuted,
    textAlign: 'center',
    lineHeight: 20,
  },
});

export default RecordsScreen;