import React, { useMemo, useState } from 'react';
import { SafeAreaView, ScrollView, View, Text, TextInput, Pressable, StyleSheet } from 'react-native';
import { StatusBar } from 'expo-status-bar';

const products = [
  { id: 1, name: 'Everyday Backpack', category: 'Accessories', price: 39.9, emoji: '🎒', color: '#f1dfd2' },
  { id: 2, name: 'Studio Headphones', category: 'Electronics', price: 59, emoji: '🎧', color: '#e5e0ed' },
  { id: 3, name: 'Classic Sneakers', category: 'Fashion', price: 74.5, emoji: '👟', color: '#dce9df' },
  { id: 4, name: 'Smart Desk Lamp', category: 'Home', price: 28, emoji: '💡', color: '#dce6eb' },
  { id: 5, name: 'Travel Bottle', category: 'Accessories', price: 18.5, emoji: '🧴', color: '#eee9d1' },
  { id: 6, name: 'Mini Speaker', category: 'Electronics', price: 32, emoji: '🔊', color: '#f0dfe2' },
];
const money = n => '€' + n.toFixed(2);

export default function App() {
  const [query, setQuery] = useState('');
  const [cart, setCart] = useState({});
  const [showCart, setShowCart] = useState(false);
  const visible = useMemo(() => products.filter(p => (p.name + p.category).toLowerCase().includes(query.toLowerCase())), [query]);
  const count = Object.values(cart).reduce((a, b) => a + b, 0);
  const total = products.reduce((s, p) => s + p.price * (cart[p.id] || 0), 0);
  const add = id => setCart(old => ({ ...old, [id]: (old[id] || 0) + 1 }));
  const change = (id, d) => setCart(old => { const next = { ...old, [id]: Math.max(0, (old[id] || 0) + d) }; if (!next[id]) delete next[id]; return next; });

  return <SafeAreaView style={s.safe}><StatusBar style="dark" /><View style={s.header}><Text style={s.brand}>A <Text style={{color:'#87917d'}}>aradshop</Text></Text><Pressable onPress={() => setShowCart(!showCart)} style={s.cart}><Text>🛍️ Cart ({count})</Text></Pressable></View>
    {showCart ? <ScrollView contentContainerStyle={s.content}><Text style={s.title}>Your cart</Text>{products.filter(p => cart[p.id]).map(p => <View key={p.id} style={s.cartRow}><Text style={{fontSize:28}}>{p.emoji}</Text><View style={{flex:1}}><Text style={s.name}>{p.name}</Text><Text>{money(p.price)} × {cart[p.id]}</Text></View><Pressable onPress={() => change(p.id,-1)} style={s.qty}><Text>−</Text></Pressable><Pressable onPress={() => add(p.id)} style={s.qty}><Text>+</Text></Pressable></View>)}<Text style={s.total}>Total: {money(total)}</Text><Text style={s.note}>Demo only — checkout is not connected.</Text></ScrollView> :
    <ScrollView contentContainerStyle={s.content}><Text style={s.eyebrow}>THE EVERYDAY EDIT</Text><Text style={s.hero}>Good finds.{"\n"}<Text style={{color:'#87917d'}}>Better days.</Text></Text><Text style={s.sub}>Useful little things, picked to brighten your everyday.</Text><TextInput value={query} onChangeText={setQuery} placeholder="Search products..." style={s.search}/><Text style={s.title}>Shop the collection</Text><View style={s.grid}>{visible.map(p => <View key={p.id} style={s.card}><View style={[s.art,{backgroundColor:p.color}]}><Text style={{fontSize:43}}>{p.emoji}</Text></View><Text style={s.category}>{p.category}</Text><Text style={s.name}>{p.name}</Text><View style={s.cardBottom}><Text style={s.price}>{money(p.price)}</Text><Pressable onPress={() => add(p.id)} style={s.add}><Text style={{color:'white',fontWeight:'700'}}>＋</Text></Pressable></View></View>)}</View></ScrollView>}
  </SafeAreaView>;
}
const s = StyleSheet.create({
 safe:{flex:1,backgroundColor:'#fbfaf7'},header:{height:62,paddingHorizontal:20,flexDirection:'row',alignItems:'center',justifyContent:'space-between',borderBottomWidth:1,borderBottomColor:'#eae8e1'},brand:{fontSize:21,fontWeight:'800',color:'#263629'},cart:{padding:10,borderWidth:1,borderColor:'#e3e1d9',borderRadius:22},content:{padding:20,paddingBottom:45},eyebrow:{fontSize:10,letterSpacing:2,color:'#87917d',fontWeight:'700',marginTop:20},hero:{fontSize:45,lineHeight:49,fontWeight:'700',color:'#20251f',marginTop:12},sub:{color:'#777d71',lineHeight:22,marginTop:14,marginBottom:22},search:{backgroundColor:'#fff',borderWidth:1,borderColor:'#e5e3db',padding:13,borderRadius:5,marginBottom:28},title:{fontSize:25,fontWeight:'700',color:'#263629',marginBottom:16},grid:{flexDirection:'row',flexWrap:'wrap',justifyContent:'space-between'},card:{width:'48%',marginBottom:22},art:{height:135,borderRadius:5,alignItems:'center',justifyContent:'center'},category:{fontSize:10,color:'#85877e',marginTop:10},name:{fontSize:13,fontWeight:'700',color:'#20251f',marginTop:4},cardBottom:{flexDirection:'row',alignItems:'center',justifyContent:'space-between',marginTop:9},price:{fontWeight:'700'},add:{backgroundColor:'#263629',width:30,height:30,borderRadius:4,alignItems:'center',justifyContent:'center'},cartRow:{flexDirection:'row',alignItems:'center',gap:12,paddingVertical:15,borderBottomWidth:1,borderBottomColor:'#eae8e1'},qty:{padding:9,backgroundColor:'#eee',borderRadius:4},total:{fontSize:20,fontWeight:'700',marginTop:25},note:{fontSize:12,color:'#85877e',marginTop:8}
});
