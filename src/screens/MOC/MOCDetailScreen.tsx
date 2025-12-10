import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { mocService } from '@/services/mocService';
import { useAuth } from '@/contexts/AuthContext';``
import { COLORS } from '@/constants/config';

export default function MOCDetailScreen({ route, navigation }: any) {
  const { moc_request_no } = route.params;
  const { user } = useAuth();
  const [mocData, setMocData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMOCDetail();
  }, []);

  const fetchMOCDetail = async () => {
    try {
      setLoading(true);
      const response = await mocService.getById(moc_request_no);
      setMocData(response);
    } catch (error) {
      console.error('Failed to fetch MOC details:', error);
      Alert.alert('Error', 'Failed to load MOC details');
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status: string) => {
    const statusLower = status?.toLowerCase();
    if (statusLower?.includes('pending')) return COLORS.warning;
    if (statusLower === 'approved') return COLORS.success;
    if (statusLower === 'rejected') return COLORS.error;
    if (statusLower === 'draft') return COLORS.secondary;
    return COLORS.textSecondary;
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
  };

  const renderInfoRow = (label: string, value: string, icon: string) => (
    <View style={styles.infoRow}>
      <View style={styles.infoLabel}>
        <Ionicons name={icon as any} size={18} color={COLORS.textSecondary} />
        <Text style={styles.labelText}>{label}</Text>
      </View>
      <Text style={styles.valueText}>{value}</Text>
    </View>
  );

  const renderActionButton = (
    title: string,
    icon: string,
    onPress: () => void,
    color: string = COLORS.primary
  ) => (
    <TouchableOpacity
      style={[styles.actionButton, { backgroundColor: color }]}
      onPress={onPress}
    >
      <Ionicons name={icon as any} size={20} color="#fff" />
      <Text style={styles.actionButtonText}>{title}</Text>
    </TouchableOpacity>
  );

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={COLORS.primary} />
        <Text style={styles.loadingText}>Loading MOC details...</Text>
      </View>
    );
  }

  if (!mocData) {
    return (
      <View style={styles.errorContainer}>
        <Ionicons name="alert-circle-outline" size={64} color={COLORS.error} />
        <Text style={styles.errorText}>MOC request not found</Text>
      </View>
    );
  }

  const canReview = mocData.status?.toLowerCase().includes('pending review');
  const canApprove = mocData.status?.toLowerCase() === 'pending approval';
  const isCreator = mocData.created_by_id === user?.userId;

  return (
    <View style={styles.container}>
      <ScrollView style={styles.scrollView}>
        {/* Header Card */}
        <View style={styles.headerCard}>
          <View style={styles.headerTop}>
            <Text style={styles.mocNumber}>{mocData.moc_request_no}</Text>
            <View style={[styles.statusBadge, { backgroundColor: getStatusColor(mocData.status) }]}>
              <Text style={styles.statusText}>{mocData.status}</Text>
            </View>
          </View>
          <Text style={styles.title}>{mocData.title}</Text>
        </View>

        {/* Basic Information */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Basic Information</Text>
          {renderInfoRow('Station', mocData.station_name, 'business')}
          {renderInfoRow('Created By', mocData.created_by, 'person')}
          {renderInfoRow('Date Created', formatDate(mocData.date), 'calendar')}
          {mocData.category && renderInfoRow('Category', mocData.category, 'pricetag')}
          {mocData.priority && renderInfoRow('Priority', mocData.priority, 'flag')}
        </View>

        {/* Description */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Description</Text>
          <Text style={styles.description}>{mocData.description}</Text>
        </View>

        {/* Timeline */}
        {(mocData.estimated_completion_date || mocData.actual_completion_date) && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Timeline</Text>
            {mocData.estimated_completion_date && 
              renderInfoRow(
                'Est. Completion', 
                formatDate(mocData.estimated_completion_date), 
                'time'
              )
            }
            {mocData.actual_completion_date && 
              renderInfoRow(
                'Actual Completion', 
                formatDate(mocData.actual_completion_date), 
                'checkmark-circle'
              )
            }
          </View>
        )}

        {/* Attachments */}
        {mocData.attachments && mocData.attachments.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Attachments</Text>
            {mocData.attachments.map((attachment: any, index: number) => (
              <TouchableOpacity key={index} style={styles.attachmentItem}>
                <Ionicons name="document-attach" size={20} color={COLORS.primary} />
                <Text style={styles.attachmentText}>{attachment.filename}</Text>
                <Ionicons name="download-outline" size={20} color={COLORS.primary} />
              </TouchableOpacity>
            ))}
          </View>
        )}

        {/* Review/Approval History */}
        {mocData.reviews && mocData.reviews.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Review History</Text>
            {mocData.reviews.map((review: any, index: number) => (
              <View key={index} style={styles.reviewItem}>
                <View style={styles.reviewHeader}>
                  <Text style={styles.reviewerName}>{review.reviewer_name}</Text>
                  <Text style={styles.reviewDate}>{formatDate(review.review_date)}</Text>
                </View>
                <View style={[
                  styles.reviewStatus,
                  { backgroundColor: getStatusColor(review.review_status) }
                ]}>
                  <Text style={styles.reviewStatusText}>{review.review_status}</Text>
                </View>
                {review.review_comments && (
                  <Text style={styles.reviewComments}>{review.review_comments}</Text>
                )}
              </View>
            ))}
          </View>
        )}
      </ScrollView>

      {/* Action Buttons */}
      <View style={styles.actionContainer}>
        {canReview && (
          <View style={styles.actionRow}>
            {renderActionButton(
              'Review',
              'eye',
              () => navigation.navigate('MOCReview', { moc_request_no }),
              COLORS.primary
            )}
          </View>
        )}
        {canApprove && (
          <View style={styles.actionRow}>
            {renderActionButton(
              'Approve',
              'checkmark-circle',
              () => navigation.navigate('MOCApproval', { moc_request_no }),
              COLORS.success
            )}
          </View>
        )}
        {isCreator && mocData.status?.toLowerCase() === 'draft' && (
          <View style={styles.actionRow}>
            {renderActionButton(
              'Edit',
              'create',
              () => navigation.navigate('MOCCreate', { moc_request_no, isDraft: true }),
              COLORS.primary
            )}
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  scrollView: {
    flex: 1,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 12,
    fontSize: 16,
    color: COLORS.textSecondary,
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
  },
  errorText: {
    marginTop: 16,
    fontSize: 18,
    fontWeight: '600',
    color: COLORS.error,
  },
  headerCard: {
    backgroundColor: '#fff',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  mocNumber: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.primary,
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  statusText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  section: {
    backgroundColor: '#fff',
    padding: 16,
    marginTop: 8,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: 12,
  },
  infoRow: {
    marginBottom: 12,
  },
  infoLabel: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  labelText: {
    fontSize: 13,
    color: COLORS.textSecondary,
    marginLeft: 8,
  },
  valueText: {
    fontSize: 15,
    color: COLORS.text,
    marginLeft: 26,
  },
  description: {
    fontSize: 15,
    color: COLORS.text,
    lineHeight: 22,
  },
  attachmentItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    backgroundColor: '#f8f9fa',
    borderRadius: 8,
    marginBottom: 8,
  },
  attachmentText: {
    flex: 1,
    fontSize: 14,
    color: COLORS.text,
    marginLeft: 12,
  },
  reviewItem: {
    padding: 12,
    backgroundColor: '#f8f9fa',
    borderRadius: 8,
    marginBottom: 12,
  },
  reviewHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  reviewerName: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.text,
  },
  reviewDate: {
    fontSize: 12,
    color: COLORS.textSecondary,
  },
  reviewStatus: {
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    marginBottom: 8,
  },
  reviewStatusText: {
    color: '#fff',
    fontSize: 11,
    fontWeight: '600',
  },
  reviewComments: {
    fontSize: 14,
    color: COLORS.textSecondary,
    fontStyle: 'italic',
  },
  actionContainer: {
    backgroundColor: '#fff',
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  actionRow: {
    marginBottom: 8,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
    borderRadius: 8,
  },
  actionButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
});