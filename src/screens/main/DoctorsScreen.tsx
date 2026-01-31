import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput } from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import { Ionicons } from '@expo/vector-icons';
import { Card } from '../../components/ui/Card';
import { COLORS, SPACING, FONT_SIZES, BORDER_RADIUS } from '../../utils/theme';

type DoctorsScreenNavigationProp = StackNavigationProp<any, 'Doctors'>;

interface Props {
  navigation: DoctorsScreenNavigationProp;
}

const DoctorsScreen: React.FC<Props> = ({ navigation }) => {
  const [searchQuery, setSearchQuery] = useState('');

  const doctors = [
    {
      id: '1',
      name: 'Dr. Sarah Johnson',
      specialty: 'Cardiologist',
      rating: 4.8,
      experience: '15 years',
      fee: '$150',
      available: true,
      image: '👩‍⚕️'
    },
    {
      id: '2',
      name: 'Dr. Michael Chen',
      specialty: 'Neurologist',
      rating: 4.9,
      experience: '12 years',
      fee: '$200',
      available: true,
      image: '👨‍⚕️'
    },
    {
      id: '3',
      name: 'Dr. Emily Davis',
      specialty: 'Dermatologist',
      rating: 4.7,
      experience: '8 years',
      fee: '$120',
      available: false,
      image: '👩‍⚕️'
    },
    {
      id: '4',
      name: 'Dr. James Wilson',
      specialty: 'Orthopedic',
      rating: 4.6,
      experience: '20 years',
      fee: '$180',
      available: true,
      image: '👨‍⚕️'
    }
  ];

  const specialties = ['All', 'Cardiology', 'Neurology', 'Dermatology', 'Orthopedic', 'Pediatrics'];
  const [selectedSpecialty, setSelectedSpecialty] = useState('All');

  const filteredDoctors = doctors.filter(doctor => 
    (selectedSpecialty === 'All' || doctor.specialty.includes(selectedSpecialty.slice(0, -1))) &&
    doctor.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Find Doctors</Text>
        <TouchableOpacity>
          <Ionicons name="filter" size={24} color={COLORS.primary} />
        </TouchableOpacity>
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <Ionicons name="search" size={20} color={COLORS.textMuted} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search doctors..."
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
      </View>

      {/* Specialties Filter */}
      <View style={styles.specialtiesWrapper}>
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          style={styles.specialtiesContainer}
          contentContainerStyle={styles.specialtiesContent}
        >
          {specialties.map((specialty) => (
            <TouchableOpacity
              key={specialty}
              style={[
                styles.specialtyChip,
                selectedSpecialty === specialty && styles.selectedSpecialtyChip
              ]}
              onPress={() => setSelectedSpecialty(specialty)}
              activeOpacity={0.7}
            >
              <Text style={[
                styles.specialtyText,
                selectedSpecialty === specialty && styles.selectedSpecialtyText
              ]}>
                {specialty}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Doctors List */}
      <ScrollView style={styles.doctorsList} showsVerticalScrollIndicator={false}>
        {filteredDoctors.map((doctor) => (
          <TouchableOpacity
            key={doctor.id}
            onPress={() => navigation.navigate('DoctorDetails', { doctor })}
          >
            <Card style={styles.doctorCard}>
              <View style={styles.doctorInfo}>
                <View style={styles.doctorAvatar}>
                  <Text style={styles.avatarText}>{doctor.image}</Text>
                </View>
                
                <View style={styles.doctorDetails}>
                  <Text style={styles.doctorName}>{doctor.name}</Text>
                  <Text style={styles.doctorSpecialty}>{doctor.specialty}</Text>
                  
                  <View style={styles.doctorMeta}>
                    <View style={styles.ratingContainer}>
                      <Ionicons name="star" size={16} color={COLORS.warning} />
                      <Text style={styles.rating}>{doctor.rating}</Text>
                    </View>
                    <Text style={styles.experience}>{doctor.experience}</Text>
                  </View>
                </View>
                
                <View style={styles.doctorActions}>
                  <Text style={styles.fee}>{doctor.fee}</Text>
                  <View style={[
                    styles.availabilityBadge,
                    { backgroundColor: doctor.available ? COLORS.success : COLORS.error }
                  ]}>
                    <Text style={styles.availabilityText}>
                      {doctor.available ? 'Available' : 'Busy'}
                    </Text>
                  </View>
                </View>
              </View>
            </Card>
          </TouchableOpacity>
        ))}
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
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.card,
    margin: SPACING.md,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderRadius: BORDER_RADIUS.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  searchInput: {
    flex: 1,
    marginLeft: SPACING.sm,
    fontSize: FONT_SIZES.md,
    color: COLORS.textPrimary,
  },
  specialtiesWrapper: {
    backgroundColor: COLORS.card,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  specialtiesContainer: {
    paddingHorizontal: SPACING.md,
    marginBottom: SPACING.md,
    paddingVertical: SPACING.sm,
  },
  specialtiesContent: {
    paddingRight: SPACING.md,
  },
  specialtyChip: {
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
    marginRight: SPACING.md,
    backgroundColor: COLORS.card,
    borderRadius: BORDER_RADIUS.full,
    borderWidth: 2,
    borderColor: COLORS.border,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    minWidth: 80,
    alignItems: 'center',
    transform: [{ scale: 1 }],
  },
  selectedSpecialtyChip: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
    shadowColor: COLORS.primary,
    shadowOpacity: 0.3,
    elevation: 6,
    transform: [{ scale: 1.05 }],
  },
  specialtyText: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.textPrimary,
    fontWeight: '600',
    textAlign: 'center',
  },
  selectedSpecialtyText: {
    color: COLORS.card,
    fontWeight: 'bold',
  },
  doctorsList: {
    flex: 1,
    paddingHorizontal: SPACING.md,
  },
  doctorCard: {
    marginBottom: SPACING.md,
  },
  doctorInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  doctorAvatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: COLORS.background,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: SPACING.md,
  },
  avatarText: {
    fontSize: 30,
  },
  doctorDetails: {
    flex: 1,
  },
  doctorName: {
    fontSize: FONT_SIZES.md,
    fontWeight: '600',
    color: COLORS.textPrimary,
    marginBottom: SPACING.xs,
  },
  doctorSpecialty: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.textMuted,
    marginBottom: SPACING.sm,
  },
  doctorMeta: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: SPACING.md,
  },
  rating: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.textPrimary,
    marginLeft: SPACING.xs,
    fontWeight: '500',
  },
  experience: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.textMuted,
  },
  doctorActions: {
    alignItems: 'flex-end',
  },
  fee: {
    fontSize: FONT_SIZES.md,
    fontWeight: 'bold',
    color: COLORS.primary,
    marginBottom: SPACING.sm,
  },
  availabilityBadge: {
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.xs,
    borderRadius: BORDER_RADIUS.sm,
  },
  availabilityText: {
    fontSize: FONT_SIZES.xs,
    color: COLORS.card,
    fontWeight: '600',
  },
});

export default DoctorsScreen;