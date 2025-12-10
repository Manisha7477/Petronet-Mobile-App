import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  RefreshControl,
  ActivityIndicator,
  TextInput,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '@/contexts/AuthContext';
import { apiService } from '@/services/apiService';
import { COLORS } from '@/constants/config';

interface MOCTableRow {
  slNo: number;
  moc_request_no: string;
  title: string;
  station_name: string;
  created_by: string;
  date: string;
  status: string;
}

interface MOCStats {
  total: number;
  pending: number;
  approved: number;
  rejected: number;
}

export default function MOCListScreen({ navigation }: any) {
  const { user } = useAuth();
  const [tableData, setTableData] = useState<MOCTableRow[]>([]);
  const [filteredData, setFilteredData] = useState<MOCTableRow[]>([]);
  const [stats, setStats] = useState<MOCStats>({
    total: 0,
    pending: 0,
    approved: 0,
    rejected: 0,
  });
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  // Get page title based on role
  const getPageTitle = (roleName?: string) => {
    switch (roleName) {
      case 'Engineer':
        return 'Management of Changes';
      case 'SIC':
        return 'Reviewer Dashboard';
      case 'Head of Operations':
        return 'Approver Dashboard';
      default:
        return 'Management of Change';
    }
  };

  const pageTitle = getPageTitle(user?.roleName);

  // Fetch MOC data
  const fetchMocData = async () => {
    try {
      setLoading(true);
      const userId = user?.userId;
      const response = await apiService.get(`/api/MOC/GetByUser/${userId}`);
      const records = response?.data?.data || [];
      
      if (Array.isArray(records)) {
        const formatted = records.map((item: any, idx: number) => ({
          ...item,
          slNo: idx + 1,
        }));
        setTableData(formatted);
        setFilteredData(formatted);
        
        // Calculate stats
        const total = formatted.length;
        const pending = formatted.filter((item: any) => 
          item.status.toLowerCase().includes('pending')
        ).length;
        const approved = formatted.filter((item: any) => 
          item.status.toLowerCase() === 'approved'
        ).length;
        const rejected = formatted.filter((item: any) => 
          item.status.toLowerCase() === 'rejected'
        ).length;
        
        setStats({ total, pending, approved, rejected });
      }
    } catch (error) {
      console.error('Failed to fetch MOC data:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMocData();
  }, []);

  // Handle search
  useEffect(() => {
    if (!searchQuery) {
      setFilteredData(tableData);
      return;
    }

    const query = searchQuery.toLowerCase();
    const filtered = tableData.filter((row) =>
      row.moc_request_no.toLowerCase().includes(query) ||
      row.title.toLowerCase().includes(query) ||
      row.station_name.toLowerCase().includes(query) ||
      row.created_by.toLowerCase().includes(query) ||
      row.status.toLowerCase().includes(query)
    );
    setFilteredData(filtered);
  }, [searchQuery, tableData]);

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchMocData();
    setRefreshing(false);
  };

  const getStatusColor = (status: string) => {
    const statusLower = status.toLowerCase();
    if (statusLower.includes('pending')) return COLORS.warning;
    if (statusLower === 'approved') return COLORS.success;
    if (statusLower === 'rejected') return COLORS.error;
    if (statusLower === 'draft') return COLORS.secondary;
    return COLORS.textSecondary;
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-GB');
  };

  const handleViewMOC = (row: MOCTableRow) => {
    navigation.navigate('MOCDetail', { 
      moc_request_no: row.moc_request_no,
      data: row 
    });
  };

  const handleCreateMOC = () => {
    navigation.navigate('MOCCreate');
  };

  const renderStatsCard = (
    icon: string,
    label: string,
    value: number,
    color: string
  ) => (
    <View style={[styles.statsCard, { borderLeftColor: color }]}>
      <Ionicons name={icon as any} size={28} color={color} />
      <View style={styles.statsContent}>
        <Text style={styles.statsValue}>{value}</Text>
        <Text style={styles.statsLabel}>{label}</Text>
      </View>
    </View>
  );

  const renderItem = ({ item }: { item: MOCTableRow }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() => handleViewMOC(item)}
    >
      <View style={styles.cardHeader}>
        <View style={styles.cardHeaderLeft}>
          <Text style={styles.mocNumber}>{item.moc_request_no}</Text>
          <View style={[styles.statusBadge, { backgroundColor: getStatusColor(item.status) }]}>
            <Text style={styles.statusText}>{item.status}</Text>
          </View>
        </View>
        <Ionicons name="chevron-forward" size={20} color={COLORS.textLight} />
      </View>

      <Text style={styles.cardTitle} numberOfLines={2}>
        {item.title}
      </Text>

      <View style={styles.cardInfo}>
        <View style={styles.infoRow}>
          <Ionicons name="business-outline" size={16} color={COLORS.textSecondary} />
          <Text style={styles.infoText}>{item.station_name}</Text>
        </View>
        <View style={styles.infoRow}>
          <Ionicons name="person-outline" size={16} color={COLORS.textSecondary} />
          <Text style={styles.infoText}>{item.created_by}</Text>
        </View>
        <View style={styles.infoRow}>
          <Ionicons name="calendar-outline" size={16} color={COLORS.textSecondary} />
          <Text style={styles.infoText}>{formatDate(item.date)}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  const renderEmpty = () => (
    <View style={styles.emptyContainer}>
      <Ionicons name="document-outline" size={64} color={COLORS.textLight} />
      <Text style={styles.emptyText}>No MOC requests found</Text>
      <Text style={styles.emptySubtext}>
        {searchQuery ? 'Try a different search term' : 'Create your first MOC request'}
      </Text>
    </View>
  );

  if (loading && !refreshing) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={COLORS.primary} />
        <Text style={styles.loadingText}>Loading MOC requests...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>{pageTitle}</Text>
        {user?.roleName === 'Engineer' && (
          <Text style={styles.headerSubtitle}>
            Manage your change requests
          </Text>
        )}
      </View>

      {/* Stats Cards */}
      <View style={styles.statsContainer}>
        <View style={styles.statsRow}>
          {renderStatsCard('document-text', 'Total', stats.total, COLORS.primary)}
          {renderStatsCard('time', 'Pending', stats.pending, COLORS.warning)}
        </View>
        <View style={styles.statsRow}>
          {renderStatsCard('checkmark-circle', 'Approved', stats.approved, COLORS.success)}
          {renderStatsCard('close-circle', 'Rejected', stats.rejected, COLORS.error)}
        </View>
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <Ionicons name="search" size={20} color={COLORS.textSecondary} style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search MOC requests..."
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
        {searchQuery.length > 0 && (
          <TouchableOpacity onPress={() => setSearchQuery('')}>
            <Ionicons name="close-circle" size={20} color={COLORS.textSecondary} />
          </TouchableOpacity>
        )}
      </View>

      {/* List */}
      <FlatList
        data={filteredData}
        renderItem={renderItem}
        keyExtractor={(item) => item.moc_request_no}
        contentContainerStyle={[
          styles.list,
          filteredData.length === 0 && styles.listEmpty,
        ]}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        ListEmptyComponent={renderEmpty}
      />

      {/* FAB - Create Button (only for Engineers) */}
      {user?.roleName === 'Engineer' && (
        <TouchableOpacity
          style={styles.fab}
          onPress={handleCreateMOC}
        >
          <Ionicons name="add" size={28} color="#fff" />
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    backgroundColor: '#fff',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 14,
    color: COLORS.textSecondary,
  },
  statsContainer: {
    backgroundColor: '#fff',
    padding: 16,
    marginBottom: 8,
  },
  statsRow: {
    flexDirection: 'row',
    marginBottom: 12,
  },
  statsCard: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 8,
    marginHorizontal: 4,
    borderLeftWidth: 4,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  statsContent: {
    marginLeft: 12,
  },
  statsValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  statsLabel: {
    fontSize: 12,
    color: COLORS.textSecondary,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    marginHorizontal: 16,
    marginBottom: 16,
    paddingHorizontal: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    height: 44,
    fontSize: 16,
    color: COLORS.text,
  },
  list: {
    padding: 16,
  },
  listEmpty: {
    flexGrow: 1,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  cardHeaderLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  mocNumber: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.primary,
    marginRight: 12,
  },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  statusText: {
    color: '#fff',
    fontSize: 11,
    fontWeight: '600',
  },
  cardTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: 12,
  },
  cardInfo: {
    gap: 6,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  infoText: {
    fontSize: 13,
    color: COLORS.textSecondary,
    marginLeft: 8,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 32,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: '600',
    color: COLORS.text,
    marginTop: 16,
    marginBottom: 8,
  },
  emptySubtext: {
    fontSize: 14,
    color: COLORS.textSecondary,
    textAlign: 'center',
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
  fab: {
    position: 'absolute',
    right: 20,
    bottom: 20,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
  },
});