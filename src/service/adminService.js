import { supabase } from '../global/supabase'

export const getAdmin = async()  => {
    const {data, error} = await supabase
    .from('tbl_admin')
    .select()
    .eq('id',sessionStorage.getItem('aid'))
    return data
}