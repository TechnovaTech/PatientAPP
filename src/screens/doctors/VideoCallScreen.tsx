import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SPACING, FONT_SIZES } from '../../utils/theme';

type VideoCallScreenNavigationProp = StackNavigationProp<any, 'VideoCall'>;

interface Props {
  navigation: VideoCallScreenNavigationProp;
}

const VideoCallScreen: React.FC<Props> = ({ navigation }) => {
  const [isMuted, setIsMuted] = useState(false);
  const [isVideoOff, setIsVideoOff] = useState(false);
  const [callDuration, setCallDuration] = useState(0);
  const [isConnected, setIsConnected] = useState(false);

  useEffect(() => {
    // Simulate connection after 2 seconds
    const connectTimer = setTimeout(() => {
      setIsConnected(true);
    }, 2000);

    return () => clearTimeout(connectTimer);
  }, []);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isConnected) {
      interval = setInterval(() => {
        setCallDuration(prev => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isConnected]);

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleEndCall = () => {
    Alert.alert(
      'End Call',
      'Are you sure you want to end the call?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'End Call', 
          style: 'destructive',
          onPress: () => navigation.navigate('Main')
        }
      ]
    );
  };

  const handleToggleMute = () => {
    setIsMuted(!isMuted);
  };

  const handleToggleVideo = () => {
    setIsVideoOff(!isVideoOff);
  };

  const handleSwitchCamera = () => {
    Alert.alert('Camera', 'Switching camera...');
  };

  const handleChat = () => {
    Alert.alert('Chat', 'Chat feature coming soon!');
  };

  return (
    <View style={styles.container}>
      {/* Doctor Video Area */}
      <View style={styles.doctorVideoContainer}>
        {!isConnected ? (
          <View style={styles.connectingContainer}>
            <View style={styles.doctorAvatar}>
              <Text style={styles.avatarText}>👩⚕️</Text>
            </View>
            <Text style={styles.connectingText}>Connecting to Dr. Sarah Johnson...</Text>
            <View style={styles.loadingDots}>
              <View style={[styles.dot, styles.dot1]} />
              <View style={[styles.dot, styles.dot2]} />
              <View style={[styles.dot, styles.dot3]} />
            </View>
          </View>
        ) : (
          <View style={styles.connectedContainer}>
            <View style={styles.doctorAvatar}>
              <Text style={styles.avatarText}>👩⚕️</Text>
            </View>
            <View style={styles.callInfo}>
              <Text style={styles.doctorName}>Dr. Sarah Johnson</Text>
              <Text style={styles.callStatus}>Connected</Text>
              <Text style={styles.callDuration}>{formatDuration(callDuration)}</Text>
            </View>
          </View>
        )}
      </View>

      {/* Patient Video (Small) */}
      <View style={styles.patientVideoContainer}>
        {isVideoOff ? (
          <View style={styles.videoOffContainer}>
            <Ionicons name="videocam-off" size={24} color={COLORS.card} />
          </View>
        ) : (
          <View style={styles.patientAvatar}>
            <Text style={styles.patientAvatarText}>👤</Text>
          </View>
        )}
      </View>

      {/* Call Controls */}
      <View style={styles.controlsContainer}>
        <View style={styles.controlsRow}>
          {/* Mute Button */}
          <TouchableOpacity
            style={[styles.controlButton, isMuted && styles.activeControlButton]}
            onPress={handleToggleMute}
          >
            <Ionicons 
              name={isMuted ? "mic-off" : "mic"} 
              size={24} 
              color={isMuted ? COLORS.card : COLORS.textPrimary} 
            />
          </TouchableOpacity>

          {/* Video Button */}
          <TouchableOpacity
            style={[styles.controlButton, isVideoOff && styles.activeControlButton]}
            onPress={handleToggleVideo}
          >
            <Ionicons 
              name={isVideoOff ? "videocam-off" : "videocam"} 
              size={24} 
              color={isVideoOff ? COLORS.card : COLORS.textPrimary} 
            />
          </TouchableOpacity>

          {/* Switch Camera */}
          <TouchableOpacity
            style={styles.controlButton}
            onPress={handleSwitchCamera}
          >
            <Ionicons name="camera-reverse" size={24} color={COLORS.textPrimary} />
          </TouchableOpacity>

          {/* Chat Button */}
          <TouchableOpacity
            style={styles.controlButton}
            onPress={handleChat}
          >
            <Ionicons name="chatbubble" size={24} color={COLORS.textPrimary} />
          </TouchableOpacity>

          {/* End Call Button */}
          <TouchableOpacity
            style={styles.endCallButton}
            onPress={handleEndCall}
          >
            <Ionicons name="call" size={24} color={COLORS.card} />
          </TouchableOpacity>
        </View>

        {/* Additional Controls */}
        <View style={styles.additionalControls}>
          <TouchableOpacity style={styles.additionalButton}>
            <Ionicons name="volume-high" size={20} color={COLORS.textMuted} />
            <Text style={styles.additionalButtonText}>Speaker</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.additionalButton}>
            <Ionicons name="recording" size={20} color={COLORS.textMuted} />
            <Text style={styles.additionalButtonText}>Record</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.additionalButton}>
            <Ionicons name="share" size={20} color={COLORS.textMuted} />
            <Text style={styles.additionalButtonText}>Share</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Call Status Bar */}
      <View style={styles.statusBar}>
        <View style={styles.statusIndicator}>
          <View style={[styles.statusDot, { backgroundColor: isConnected ? COLORS.success : COLORS.warning }]} />
          <Text style={styles.statusText}>
            {isConnected ? 'Connected' : 'Connecting...'}
          </Text>
        </View>
        
        {isConnected && (
          <View style={styles.qualityIndicator}>
            <Ionicons name="wifi" size={16} color={COLORS.success} />
            <Text style={styles.qualityText}>HD</Text>
          </View>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a1a',
  },
  doctorVideoContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#2a2a2a',
  },
  connectingContainer: {
    alignItems: 'center',
  },
  connectedContainer: {
    alignItems: 'center',
  },
  doctorAvatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: SPACING.lg,
  },
  avatarText: {
    fontSize: 60,
  },
  connectingText: {
    fontSize: FONT_SIZES.lg,
    color: COLORS.card,
    marginBottom: SPACING.lg,
    textAlign: 'center',
  },
  loadingDots: {
    flexDirection: 'row',
    gap: SPACING.sm,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.primary,
  },
  dot1: {
    opacity: 0.4,
  },
  dot2: {
    opacity: 0.7,
  },
  dot3: {
    opacity: 1,
  },
  callInfo: {
    alignItems: 'center',
  },
  doctorName: {
    fontSize: FONT_SIZES.xl,
    fontWeight: 'bold',
    color: COLORS.card,
    marginBottom: SPACING.xs,
  },
  callStatus: {
    fontSize: FONT_SIZES.md,
    color: COLORS.success,
    marginBottom: SPACING.sm,
  },
  callDuration: {
    fontSize: FONT_SIZES.lg,
    color: COLORS.card,
    fontWeight: '500',
  },
  patientVideoContainer: {
    position: 'absolute',
    top: SPACING.xxl + 20,
    right: SPACING.md,
    width: 120,
    height: 160,
    borderRadius: SPACING.md,
    backgroundColor: '#3a3a3a',
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: COLORS.primary,
  },
  videoOffContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#2a2a2a',
  },
  patientAvatar: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.secondary,
  },
  patientAvatarText: {
    fontSize: 40,
  },
  controlsContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    paddingVertical: SPACING.lg,
    paddingHorizontal: SPACING.md,
  },
  controlsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    marginBottom: SPACING.md,
  },
  controlButton: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  activeControlButton: {
    backgroundColor: COLORS.error,
  },
  endCallButton: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: COLORS.error,
    alignItems: 'center',
    justifyContent: 'center',
  },
  additionalControls: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  additionalButton: {
    alignItems: 'center',
    padding: SPACING.sm,
  },
  additionalButtonText: {
    fontSize: FONT_SIZES.xs,
    color: COLORS.textMuted,
    marginTop: SPACING.xs,
  },
  statusBar: {
    position: 'absolute',
    top: SPACING.xxl,
    left: SPACING.md,
    right: SPACING.md,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderRadius: SPACING.lg,
  },
  statusIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: SPACING.sm,
  },
  statusText: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.card,
    fontWeight: '500',
  },
  qualityIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  qualityText: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.success,
    marginLeft: SPACING.xs,
    fontWeight: '500',
  },
});

export default VideoCallScreen;