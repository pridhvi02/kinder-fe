import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image } from 'react-native';
import { Ionicons, MaterialIcons } from '@expo/vector-icons';
import { Event } from '../../types';
import { Badge } from './Badge';
import { Avatar } from './Avatar';

interface EventCardProps {
  event: Event;
  onPress?: () => void;
}

export default function EventCard({ event, onPress }: EventCardProps) {
  const spotsLeft = event.maxAttendees - event.currentAttendees.length;

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <TouchableOpacity
      style={styles.container}
      onPress={onPress}
      activeOpacity={0.8}
    >
      {/* AI Recommended Badge */}
      {event.isAIRecommended && (
        <View style={styles.recommendedContainer}>
          <Ionicons name="sparkles" size={16} color="#FF6B35" />
          <Text style={styles.recommendedText}>Recommended for you</Text>
          {event.matchScore && (
            <View style={styles.matchBadgeContainer}>
              <Badge variant="secondary">
                {event.matchScore}% match
              </Badge>
            </View>
          )}
        </View>
      )}

      {/* Event Title & Host */}
      <View style={styles.headerContainer}>
        <Avatar
          size={48}
          source={{ uri: event.host.avatar }}
          fallback={event.host.name.charAt(0)}
        />
        <View style={styles.titleContainer}>
          <Text style={styles.eventTitle} numberOfLines={2}>
            {event.title}
          </Text>
          <Text style={styles.hostName}>
            Hosted by {event.host.name}
          </Text>
        </View>
      </View>

      {/* Event Details */}
      <View style={styles.detailsContainer}>
        <View style={styles.detailRow}>
          <Ionicons name="calendar" size={16} color="#8E8E93" />
          <Text style={styles.detailText}>
            {formatDate(event.date)}
          </Text>
          <Ionicons name="time" size={16} color="#8E8E93" style={styles.timeIcon} />
          <Text style={styles.detailText}>{event.time}</Text>
        </View>
        <View style={styles.detailRow}>
          <Ionicons name="location" size={16} color="#8E8E93" />
          <Text style={styles.detailText}>{event.venue.name}</Text>
          <View style={styles.distanceContainer}>
            <Text style={styles.distanceText}>{event.venue.distance}</Text>
          </View>
        </View>
      </View>

      {/* Vibe Tags */}
      <View style={styles.tagsContainer}>
        {event.vibeTags.slice(0, 3).map((tag) => (
          <View key={tag} style={styles.tagItem}>
            <Badge variant="secondary">
              {tag}
            </Badge>
          </View>
        ))}
      </View>

      {/* Attendees & Spots */}
      <View style={styles.footerContainer}>
        <View style={styles.attendeesContainer}>
          <View style={styles.avatarGroup}>
            {event.currentAttendees.slice(0, 3).map((attendee, index) => (
              <View
                key={attendee.id}
                style={[
                  styles.attendeeAvatar,
                  {
                    marginLeft: index > 0 ? -8 : 0,
                    zIndex: Math.max(0, 3 - index)
                  }
                ]}
              >
                <Avatar
                  size={28}
                  source={{ uri: attendee.avatar }}
                  fallback={attendee.name.charAt(0)}
                />
              </View>
            ))}
          </View>
          <Text style={styles.attendeeCount}>
            {event.currentAttendees.length}/{event.maxAttendees}
          </Text>
        </View>
        <View style={[styles.spotsContainer, spotsLeft <= 2 && styles.lowSpots]}>
          <Ionicons
            name="people"
            size={16}
            color={spotsLeft <= 2 ? '#FF6B35' : '#007AFF'}
          />
          <Text style={[styles.spotsText, spotsLeft <= 2 && styles.lowSpotsText]}>
            {spotsLeft} spot{spotsLeft !== 1 ? 's' : ''} left
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    marginVertical: 8,
    marginHorizontal: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    borderWidth: 1,
    borderColor: '#F2F2F7',
  },
  recommendedContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  recommendedText: {
    fontSize: 12,
    fontWeight: '500',
    color: '#FF6B35',
    marginLeft: 4,
  },
  matchBadgeContainer: {
    flex: 1,
    alignItems: 'flex-end',
  },
  headerContainer: {
    flexDirection: 'row',
    marginBottom: 12,
  },
  titleContainer: {
    flex: 1,
    marginLeft: 12,
  },
  eventTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1C1C1E',
    lineHeight: 22,
  },
  hostName: {
    fontSize: 14,
    color: '#8E8E93',
    marginTop: 2,
  },
  detailsContainer: {
    marginBottom: 12,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  detailText: {
    fontSize: 14,
    color: '#8E8E93',
    marginLeft: 6,
  },
  timeIcon: {
    marginLeft: 12,
  },
  distanceContainer: {
    flex: 1,
    alignItems: 'flex-end',
  },
  distanceText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#007AFF',
  },
  tagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 12,
  },
  tagItem: {
    marginRight: 6,
    marginBottom: 6,
  },
  footerContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  attendeesContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatarGroup: {
    flexDirection: 'row',
  },
  attendeeAvatar: {
    borderWidth: 2,
    borderColor: '#FFFFFF',
    borderRadius: 14,
  },
  attendeeCount: {
    fontSize: 14,
    color: '#8E8E93',
    marginLeft: 8,
  },
  spotsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  spotsText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#007AFF',
    marginLeft: 4,
  },
  lowSpots: {
    // Style for low spots - could add different background or border
  },
  lowSpotsText: {
    color: '#FF6B35',
  },
});
