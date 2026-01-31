import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput } from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import { Ionicons } from '@expo/vector-icons';
import { DoctorStackParamList } from '../../navigation/types';
import { AppHeader } from '../../components/ui/AppHeader';
import { Card } from '../../components/ui/Card';
import { useAppStore } from '../../store/appStore';
import { Doctor } from '../../types';
import { COLORS, SPACING, FONT_SIZES, BORDER_RADIUS } from '../../utils/theme';

type DoctorListScreenNavigationProp = StackNavigationProp<DoctorStackParamList, 'DoctorList'>;

interface Props {
  navigation: DoctorListScreenNavigationProp;
}

const DoctorListScreen: React.FC<Props> = ({ navigation }) => {
  const { doctors } = useAppStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'online' | 'offline'>('all');

  const filteredDoctors = doctors.filter(doctor => {
    const matchesSearch = doctor.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         doctor.specialization.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesFilter = selectedFilter === 'all' || 
                         (selectedFilter === 'online' && doctor.isOnline) ||
                         (selectedFilter === 'offline' && !doctor.isOnline);
    
    return matchesSearch && matchesFilter;
  });

  const handleDoctorPress = (doctorId: string) => {
    navigation.navigate('DoctorDetails', { doctorId });
  };

  const renderDoctorCard = (doctor: Doctor) => (
    <TouchableOpacity
      key={doctor.id}
      onPress={() => handleDoctorPress(doctor.id)}
    >
      <Card style={styles.doctorCard}>
        <View style={styles.doctorHeader}>
          <View style={styles.doctorAvatar}>
            <Ionicons name="person" size={32} color={COLORS.primary} />
          </View>
          <View style={styles.doctorInfo}>
            <Text style={styles.doctorName}>{doctor.name}</Text>
            <Text style={styles.doctorSpecialization}>{doctor.specialization}</Text>
            <View style={styles.doctorMeta}>
              <Text style={styles.experience}>{doctor.experience} years exp</Text>
              <View style={styles.rating}>
                <Ionicons name="star" size={12} color={COLORS.warning} />
                <Text style={styles.ratingText}>{doctor.rating}</Text>
              </View>
            </View>
          </View>
          <View style={styles.doctorStatus}>
            <View style={[styles.statusBadge, doctor.isOnline && styles.onlineBadge]}>
              <Text style={[styles.statusText, doctor.isOnline && styles.onlineText]}>
                {doctor.isOnline ? 'Online' : 'Offline'}
              </Text>
            </View>
            <Text style={styles.consultationFee}>₹{doctor.consultationFee}</Text>
          </View>
        </View>
        
        {doctor.clinicAddress && (
          <View style={styles.clinicInfo}>
            <Ionicons name="location" size={14} color={COLORS.textMuted} />
            <Text style={styles.clinicAddress}>{doctor.clinicAddress}</Text>
          </View>
        )}
        
        <View style={styles.availableSlots}>
          <Text style={styles.slotsLabel}>Available Slots:</Text>
          <View style={styles.slotsContainer}>
            {doctor.availableSlots.slice(0, 3).map((slot, index) => (
              <View key={index} style={styles.slotChip}>
                <Text style={styles.slotText}>{slot}</Text>
              </View>
            ))}
            {doctor.availableSlots.length > 3 && (
              <Text style={styles.moreSlots}>+{doctor.availableSlots.length - 3} more</Text>
            )}
          </View>
        </View>
      </Card>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <AppHeader title="Find Doctors" />
      
      <View style={styles.content}>
        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <Ionicons name="search" size={20} color={COLORS.textMuted} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search doctors or specialization"
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholderTextColor={COLORS.textMuted}
          />
        </View>

        {/* Filter Tabs */}
        <View style={styles.filterContainer}>
          {[
            { key: 'all', label: 'All' },
            { key: 'online', label: 'Online' },
            { key: 'offline', label: 'Clinic' },
          ].map((filter) => (
            <TouchableOpacity
              key={filter.key}
              style={[styles.filterTab, selectedFilter === filter.key && styles.activeFilterTab]}
              onPress={() => setSelectedFilter(filter.key as any)}
            >
              <Text style={[styles.filterText, selectedFilter === filter.key && styles.activeFilterText]}>
                {filter.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Doctors List */}
        <ScrollView style={styles.doctorsList} showsVerticalScrollIndicator={false}>
          {filteredDoctors.length === 0 ? (
            <Card style={styles.emptyCard}>
              <Ionicons name="medical-outline" size={48} color={COLORS.textMuted} />
              <Text style={styles.emptyText}>No doctors found</Text>
              <Text style={styles.emptySubtext}>Try adjusting your search or filters</Text>
            </Card>
          ) : (
            filteredDoctors.map(renderDoctorCard)
          )}
        </ScrollView>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  content: {
    flex: 1,
    padding: SPACING.md,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.card,
    borderRadius: BORDER_RADIUS.md,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    marginBottom: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  searchInput: {
    flex: 1,
    fontSize: FONT_SIZES.md,
    color: COLORS.textPrimary,
    marginLeft: SPACING.sm,
  },
  filterContainer: {
    flexDirection: 'row',
    backgroundColor: COLORS.card,
    borderRadius: BORDER_RADIUS.md,
    padding: SPACING.xs,
    marginBottom: SPACING.md,
  },
  filterTab: {
    flex: 1,
    paddingVertical: SPACING.sm,
    alignItems: 'center',
    borderRadius: BORDER_RADIUS.sm,
  },
  activeFilterTab: {
    backgroundColor: COLORS.primary,
  },
  filterText: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.textMuted,
    fontWeight: '500',
  },
  activeFilterText: {
    color: COLORS.card,
  },
  doctorsList: {
    flex: 1,
  },
  emptyCard: {
    alignItems: 'center',
    padding: SPACING.xl,
  },
  emptyText: {
    fontSize: FONT_SIZES.md,
    fontWeight: '600',
    color: COLORS.textMuted,
    marginTop: SPACING.md,
  },
  emptySubtext: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.textMuted,
    marginTop: SPACING.xs,
  },
  doctorCard: {
    marginBottom: SPACING.md,
  },
  doctorHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: SPACING.md,
  },
  doctorAvatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: `${COLORS.primary}20`,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: SPACING.md,
  },
  doctorInfo: {
    flex: 1,
  },
  doctorName: {
    fontSize: FONT_SIZES.md,
    fontWeight: '600',
    color: COLORS.textPrimary,
    marginBottom: SPACING.xs,
  },
  doctorSpecialization: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.primary,
    marginBottom: SPACING.xs,
  },
  doctorMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
  },
  experience: {
    fontSize: FONT_SIZES.xs,
    color: COLORS.textMuted,
  },
  rating: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  ratingText: {
    fontSize: FONT_SIZES.xs,
    color: COLORS.textMuted,
    marginLeft: SPACING.xs,
  },
  doctorStatus: {
    alignItems: 'flex-end',
  },
  statusBadge: {
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.xs,
    borderRadius: BORDER_RADIUS.sm,
    backgroundColor: `${COLORS.textMuted}20`,
    marginBottom: SPACING.xs,
  },
  onlineBadge: {
    backgroundColor: `${COLORS.success}20`,
  },
  statusText: {
    fontSize: FONT_SIZES.xs,
    color: COLORS.textMuted,
    fontWeight: '600',
  },
  onlineText: {
    color: COLORS.success,
  },
  consultationFee: {
    fontSize: FONT_SIZES.sm,
    fontWeight: '600',
    color: COLORS.textPrimary,
  },
  clinicInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.md,
  },
  clinicAddress: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.textMuted,
    marginLeft: SPACING.xs,
    flex: 1,
  },
  availableSlots: {
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    paddingTop: SPACING.md,
  },
  slotsLabel: {
    fontSize: FONT_SIZES.sm,
    fontWeight: '500',
    color: COLORS.textPrimary,
    marginBottom: SPACING.sm,
  },
  slotsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
    alignItems: 'center',
  },
  slotChip: {
    backgroundColor: `${COLORS.primary}20`,
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.xs,
    borderRadius: BORDER_RADIUS.sm,
  },
  slotText: {
    fontSize: FONT_SIZES.xs,
    color: COLORS.primary,
    fontWeight: '500',
  },
  moreSlots: {
    fontSize: FONT_SIZES.xs,
    color: COLORS.textMuted,
    fontStyle: 'italic',
  },
});

export default DoctorListScreen;