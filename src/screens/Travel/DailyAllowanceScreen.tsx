import React, { useState, useEffect } from "react";
import { View, Text, ScrollView, TextInput, TouchableOpacity } from "react-native";
import { COLORS } from "@/constants/config";
import { apiService } from "@/services/apiService";
import { useNavigation } from "@react-navigation/native";

const DailyAllowanceScreen: React.FC = () => {
  const navigation = useNavigation();

  const [employee, setEmployee] = useState({
    name: "",
    number: "",
    designation: "",
    grade: "",
    station: "",
    department: "",
    purpose: "",
  });

  const [travels, setTravels] = useState([{ from: "", to: "", date: "", number: "", class: "", remark: "" }]);
  const [hotels, setHotels] = useState([{ city: "", name: "", remark: "" }]);
  const [cars, setCars] = useState([{ city: "", from: "", to: "", type: "", remark: "" }]);
  const [visa, setVisa] = useState("");
  const [emigration, setEmigration] = useState(false);
  const [foreignExchange, setForeignExchange] = useState("");
  const [notes, setNotes] = useState("");

  const [errors, setErrors] = useState<any>({});

  // Fetch user profile on mount
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const storedUser = localStorage.getItem("userData");
        const parsed = storedUser ? JSON.parse(storedUser) : null;
        const userId = parsed?.userId;
        if (!userId) return;

        const res = await apiService.get(`/api/usersProfile/${userId}`);
        const data = res.data;

        setEmployee({
          name: `${data.first_name} ${data.last_name}`,
          number: data.employee_code,
          designation: data.designation,
          grade: data.grade,
          station: data.station_name,
          department: "",
          purpose: "",
        });

        // clear errors
        setErrors((prev: any) => {
          const updated = { ...prev };
          delete updated.employee;
          return updated;
        });
      } catch (err) {
        console.error("Error fetching employee profile:", err);
      }
    };
    fetchProfile();
  }, []);

  // Form validation
  const validateForm = () => {
    let newErrors: any = {};
    if (!employee.name.trim()) newErrors.name = "Employee name required";
    if (!employee.number.trim()) newErrors.number = "Employee number required";
    // ...add other validations like before
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const onSubmit = () => {
    if (!validateForm()) return;
    // submit logic
  };

  return (
    <View style={{ flex: 1, backgroundColor: "#fff", padding: 16 }}>
      <ScrollView>
        <Text style={{ fontSize: 20, fontWeight: "bold", marginBottom: 16 }}>Travel Requisition Form</Text>

        {/* Employee Info */}
        <View style={{ marginBottom: 20 }}>
          <Text style={{ fontWeight: "600" }}>Employee Name</Text>
          <TextInput
            style={{ borderWidth: 1, borderColor: "#ccc", borderRadius: 6, padding: 8, marginBottom: 10 }}
            value={employee.name}
            onChangeText={(text) => setEmployee({ ...employee, name: text })}
            placeholder="Enter employee name"
          />
          {errors.name && <Text style={{ color: "red" }}>{errors.name}</Text>}
          {/* Add other employee fields similarly */}
        </View>

        {/* Travel, Hotels, Cars sections can go here similar to above */}

        <TouchableOpacity
          onPress={onSubmit}
          style={{ backgroundColor: COLORS.primary, padding: 12, borderRadius: 8, marginTop: 20 }}
        >
          <Text style={{ color: "#fff", textAlign: "center", fontWeight: "600" }}>Submit</Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={{ backgroundColor: "#ccc", padding: 12, borderRadius: 8, marginTop: 10 }}
        >
          <Text style={{ textAlign: "center", fontWeight: "600" }}>Cancel</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
};

export default DailyAllowanceScreen;
